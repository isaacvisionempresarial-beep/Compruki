import { applyOrderAction, type OrderAction, type StoreOrder } from "@/lib/store-order";
import { buildUpdatedOrder } from "@/server/order-store-panel-status-update-build";
import { validateOrderUpdate } from "@/server/order-store-panel-status-update-validate";
export async function applyOrderUpdate(current: StoreOrder, action: OrderAction, actorName: string, rawReason: string): Promise<{ error: string; order: null } | { error: null; order: StoreOrder }> {
  const checked = await validateOrderUpdate(current, action, rawReason);
  if (checked.error) return { error: checked.error, order: null };
  const result = applyOrderAction(current, action);
  if (result.error || !result.order) return { error: result.error ?? "No se pudo actualizar el pedido.", order: null };
  return { error: null, order: buildUpdatedOrder(current, result.order, action, result.summary, checked.customerReason, actorName) };
}
