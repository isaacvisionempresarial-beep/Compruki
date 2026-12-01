import type { OrderStatus } from "@/lib/demo-data";

export function customerMissingReasonNote(order: { status: OrderStatus; customerReason?: string }) {
  if (order.customerReason?.trim()) return "";
  if (order.status === "incidencia") return "Todavía no dejó el motivo de la incidencia.";
  if (order.status === "devuelto") return "Todavía no dejó el motivo de la devolución.";
  return "";
}
