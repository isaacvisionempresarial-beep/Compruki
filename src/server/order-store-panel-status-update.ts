import type { OrderAction } from "@/lib/store-order";
import { readOrders, writeOrders } from "@/server/order-store-io";
import { applyOrderUpdate } from "@/server/order-store-panel-status-update-apply";
import { notifyOrderStatusSideEffects } from "@/server/order-store-panel-status-update-notify";
export async function updateOrder(id: string, action: OrderAction, actorName: string, rawReason = "") {
  const orders = await readOrders(); const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };
  const update = await applyOrderUpdate(current, action, actorName, rawReason);
  if (!update.order) return update;
  const order = update.order;
  await writeOrders(orders.map((item) => (item.id === id ? order : item))); notifyOrderStatusSideEffects(order, current.status, action); return update;
}
