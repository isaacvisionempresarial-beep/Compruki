/** Re-exports core de pedido (cliente, acciones, edición, talla, checkout). */
export type { CustomerOrder, CustomerStep } from "@/lib/order-customer";
export {
  customerMessage,
  customerPayLine,
  customerProgressNote,
  customerSizeHoldNote,
  customerStatusNote,
  customerSteps,
  orderWhatsAppText,
  payableTotalLabel,
  toCustomerOrder,
  validateBuyerNote,
  validateCustomerReason,
  whatsAppHref,
} from "@/lib/order-customer";

export type { OrderAction } from "@/lib/order-actions";
export {
  applyOrderAction,
  needsCustomerReason,
  ownerOnlyOrderIntent,
} from "@/lib/order-actions";
export {
  canEditDelivery,
  canEditLines,
  missingDepartmentNote,
  needsClosedDepartment,
  needsDepartment,
} from "@/lib/order-edit-gates";
export type { SizeGuide } from "@/lib/order-size";
export {
  confirmQueueNote,
  confirmSizeError,
  lineName,
  missingSizeNote,
  missingSizeQueueNote,
  needsSize,
  pendingSizeHoldPhrase,
  pendingSizeHolds,
  readyToConfirm,
} from "@/lib/order-size";
export type { CheckoutInput, DeliveryDraft } from "@/lib/order-checkout";
export {
  isStoreOrderId,
  nextOrderNumber,
  normalizeOrderNumber,
  normalizePhone,
  PENDING_PHONE_LIMIT,
  pendingCheckoutMatch,
  pendingPhoneIsFull,
  validateCheckout,
  validateDelivery,
  validateDepartment,
  validateDocument,
} from "@/lib/order-checkout";
