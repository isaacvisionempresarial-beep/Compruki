import type { OrderStatus } from "@/lib/demo-data";

export { catalogCostQueueNote, costQueueWarning } from "@/lib/order-costs-notes-queue";
export { collectionAmountSummary, collectionMarkSummary, shippingClearedSummary } from "@/lib/order-costs-notes-summaries-collection";
export { storedUtilityCaveat } from "@/lib/order-costs-notes-summaries-utility";

export function accountHoldNote(status: OrderStatus) {
  if (status === "pendiente_confirmacion") return "Sigue pendiente: no entra al margen ni a la utilidad.";
  if (status === "cancelado") return "Está cancelado: no entra al margen ni a la utilidad.";
  if (status === "incidencia") return "Está en incidencia: no suma como venta confirmada mientras dure.";
  if (status === "devuelto") return "Está devuelto: el total guardado no entra a la utilidad.";
  return "";
}
