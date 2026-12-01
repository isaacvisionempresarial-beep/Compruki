import { applyOrderAction, type OrderAction } from "@/lib/store-order";
import { readOrders, writeOrders } from "@/server/order-store-io";
import { buildUpdatedOrder } from "@/server/order-store-panel-status-update-build";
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
  const order = buildUpdatedOrder(current, result.order, action, result.summary, checked.customerReason, actorName);
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  notifyOrderStatusSideEffects(order, current.status, action);
  return { error: null, order };
}
