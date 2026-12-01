/** Identidad de pedido, checkout y datos de entrega. */

export type { CheckoutInput, DeliveryDraft } from "@/lib/order-checkout-types";

export {
  isStoreOrderId,
  nextOrderNumber,
  PENDING_PHONE_LIMIT,
  pendingPhoneIsFull,
} from "@/lib/order-checkout-identity";

export { normalizeOrderNumber, normalizePhone } from "@/lib/order-checkout-normalize";

export {
  validateCheckout,
  validateDelivery,
  validateDepartment,
  validateDocument,
} from "@/lib/order-checkout-validate";

export { pendingCheckoutMatch } from "@/lib/order-checkout-match";