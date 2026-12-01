import { STATUS_LABEL } from "@/lib/demo-data";
import { needsBuyerNoteReview, needsCustomerNotice } from "@/lib/store-order";
import type { StoreOrder } from "@/lib/store-order";

export const FOLLOWUP_PRIORITY_SYSTEM = [
  "Eres AG-07 Gestor de Clientes de COMPRUKI (panel dueño, Colombia).",
  "Devuelve SOLO JSON: {suggestions:[{orderNumber,reason}]}.",
  "Máximo 8. Solo pedidos que merecen seguimiento humano pronto.",
  "reason ≤180 chars. Español colombiano. No menciones Dropi ni OpenAI.",
  "No inventes pedidos. No digas que enviaste WhatsApp.",
].join(" ");

export function followupPrioritySample(orders: StoreOrder[]) {
  return orders
    .filter((order) => !["cancelado"].includes(order.status))
    .slice(0, 24)
    .map((order) => ({
      number: order.number,
      status: order.status,
      statusLabel: STATUS_LABEL[order.status],
      name: order.customerName.trim().slice(0, 40),
      needsNotice: needsCustomerNotice(order),
      buyerNotePending: needsBuyerNoteReview(order),
      incidence: order.status === "incidencia",
    }));
}
