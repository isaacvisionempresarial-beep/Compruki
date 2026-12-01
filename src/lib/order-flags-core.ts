/** Banderas de incidencia, devolución y cancelación. */
import type { OrderStatus } from "@/lib/demo-data";

export { customerMissingReasonNote } from "@/lib/order-flags-reason-note";
export type FlagEvent = { summary: string };
type Reasoned = { status: OrderStatus; customerReason?: string };

export function cancelledByCustomer(order: { status: OrderStatus; history?: FlagEvent[] }) {
  return order.status === "cancelado" && (order.history ?? []).some((event) => event.summary.startsWith("Canceló su pedido"));
}

export function needsIncidenceReason(order: Reasoned) {
  return order.status === "incidencia" && !order.customerReason?.trim();
}

export function needsReturnReason(order: Reasoned) {
  return order.status === "devuelto" && !order.customerReason?.trim();
}

export function needsReturnFreight(order: { status: OrderStatus; returnFreight?: number }) {
  return order.status === "devuelto" && typeof order.returnFreight !== "number";
}
