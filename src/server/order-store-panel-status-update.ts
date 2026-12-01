import { bogotaNow } from "@/lib/catalog";
import {
  applyOrderAction,
  collectionMarkSummary,
  type OrderAction,
  type StoreOrder,
} from "@/lib/store-order";
import { newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";
import { saleStopSummary } from "@/server/order-store-panel-status-update-helpers";
import { notifyOrderStatusSideEffects } from "@/server/order-store-panel-status-update-notify";
import { validateOrderUpdate } from "@/server/order-store-panel-status-update-validate";

export async function updateOrder(id: string, action: OrderAction, actorName: string, rawReason = "") {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };

  const checked = await validateOrderUpdate(current, action, rawReason);
  if (checked.error) return { error: checked.error, order: null };

  const result = applyOrderAction(current, action);
  if (result.error || !result.order) return { error: result.error ?? "No se pudo actualizar el pedido.", order: null };

  const order: StoreOrder = {
    ...result.order,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary:
          action === "cobrar" || action === "quitar_cobro"
            ? collectionMarkSummary(current, action === "cobrar")
            : saleStopSummary(action, result.summary, current.collected),
      },
      ...current.history,
    ],
  };
  if (checked.customerReason) order.customerReason = checked.customerReason;
  else if (action !== "resolver") delete order.customerReason;
  if (order.status !== current.status || order.collected !== current.collected) delete order.customerNotifiedAt;

  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  notifyOrderStatusSideEffects(order, current.status, action);

  return { error: null, order };
}
