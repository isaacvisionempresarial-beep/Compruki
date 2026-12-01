/** Transiciones de estado del pedido (panel). */

export type { ActionOrder, ActionSpec, OrderAction } from "@/lib/order-actions-specs";
export { ORDER_ACTION_SPECS } from "@/lib/order-actions-specs";

export {
  actionAllowed,
  applyOrderAction,
  listOrderActions,
  needsCustomerReason,
  ownerOnlyOrderIntent,
} from "@/lib/order-actions-apply";