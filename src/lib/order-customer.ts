/** Textos y vista pública del pedido para el comprador. */

export type { CustomerOrder, CustomerOrderLine, CustomerStep } from "@/lib/order-customer-types";

export {
  customerPayLine,
  customerSizeHoldNote,
  customerSteps,
  payableTotalLabel,
  validateBuyerNote,
  validateCustomerReason,
} from "@/lib/order-customer-pay";

export { customerMessage, customerProgressNote, customerStatusNote } from "@/lib/order-customer-status";

export { orderWhatsAppText, toCustomerOrder, whatsAppHref } from "@/lib/order-customer-map";