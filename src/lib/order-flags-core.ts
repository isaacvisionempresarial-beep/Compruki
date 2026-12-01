/** Banderas de incidencia, devolución y cancelación. */
import type { OrderStatus } from "@/lib/demo-data";

export type FlagEvent = { summary: string };

export function cancelledByCustomer(order: { status: OrderStatus; history?: FlagEvent[] }) {
  return (
    order.status === "cancelado" &&
    (order.history ?? []).some((event) => event.summary.startsWith("Canceló su pedido"))
  );
}

export function needsIncidenceReason(order: { status: OrderStatus; customerReason?: string }) {
  return order.status === "incidencia" && !order.customerReason?.trim();
}

export function needsReturnReason(order: { status: OrderStatus; customerReason?: string }) {
  return order.status === "devuelto" && !order.customerReason?.trim();
}

export function needsReturnFreight(order: { status: OrderStatus; returnFreight?: number }) {
  return order.status === "devuelto" && typeof order.returnFreight !== "number";
}

export function customerMissingReasonNote(order: { status: OrderStatus; customerReason?: string }) {
  if (order.customerReason?.trim()) return "";
  if (order.status === "incidencia") return "Todavía no dejó el motivo de la incidencia.";
  if (order.status === "devuelto") return "Todavía no dejó el motivo de la devolución.";
  return "";
}
