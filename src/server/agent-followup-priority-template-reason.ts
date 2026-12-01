import type { StoreOrder } from "@/lib/store-order";
import { needsBuyerNoteReview, needsCustomerNotice, needsIncidenceReason } from "@/lib/store-order";

/** Motivo de seguimiento para un pedido, o "" si no aplica. */
export function followupReason(order: StoreOrder): string {
  if (needsBuyerNoteReview(order)) return "El comprador dejó un aviso sin leer en el pedido.";
  if (order.status === "incidencia") return needsIncidenceReason(order) ? "Incidencia sin motivo anotado: conviene contactar." : "Incidencia abierta: avisar avance al cliente.";
  if (needsCustomerNotice(order)) return "Falta marcar el aviso al cliente tras un cambio.";
  if (order.status === "pendiente_confirmacion") return "Pendiente de confirmación: verificar datos o interés.";
  if (order.status === "entregado" && !order.customerNotifiedAt) return "Entregado: seguimiento breve de satisfacción (opcional).";
  return "";
}
