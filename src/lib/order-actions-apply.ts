/** Aplicar y listar transiciones de estado del pedido (panel). */
import { ORDER_ACTION_SPECS, type ActionOrder, type OrderAction } from "@/lib/order-actions-specs";
import { actionAllowed } from "@/lib/order-actions-apply-allowed";

export { actionAllowed } from "@/lib/order-actions-apply-allowed";
export { listOrderActions } from "@/lib/order-actions-apply-list";
export { needsCustomerReason, ownerOnlyOrderIntent } from "@/lib/order-actions-apply-intent";

export function applyOrderAction<T extends ActionOrder>(order: T, action: OrderAction):
  | { error: string; order: null; summary?: undefined }
  | { error: null; order: T; summary: string } {
  const spec = ORDER_ACTION_SPECS.find((item) => item.id === action);
  if (!spec || !actionAllowed(order, action)) return { error: "Esa acción no corresponde al estado del pedido.", order: null };
  return { error: null, order: { ...order, status: spec.status ?? order.status, collected: spec.collected ?? order.collected }, summary: spec.summary };
}
