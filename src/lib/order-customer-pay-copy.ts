import type { OrderStatus } from "@/lib/demo-data";

export { customerPayLine } from "@/lib/order-customer-pay-line";
export { validateBuyerNote, validateCustomerReason } from "@/lib/order-customer-pay-notes";

export function payableTotalLabel(status: OrderStatus) {
  if (status === "cancelado" || status === "devuelto" || status === "entregado" || status === "incidencia") return "Total guardado";
  return "Total al recibir";
}
