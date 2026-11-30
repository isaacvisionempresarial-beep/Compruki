/** Banderas de incidencia, devolución, aviso y lectura del comprador. */
import type { OrderStatus } from "@/lib/demo-data";

export type FlagEvent = { summary: string };

export function cancelledByCustomer(order: { status: OrderStatus; history?: FlagEvent[] }) {
  return order.status === "cancelado" && (order.history ?? []).some((event) => event.summary.startsWith("Canceló su pedido"));
}

const NOTICE_STATUS: OrderStatus[] = [
  "confirmado",
  "en_preparacion",
  "en_transporte",
  "entregado",
  "devuelto",
  "cancelado",
  "incidencia",
];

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

export function needsCustomerNotice(order: {
  status: OrderStatus;
  customerNotifiedAt?: string;
  history?: FlagEvent[];
}) {
  if (order.customerNotifiedAt) return false;
  if (cancelledByCustomer(order)) return false;
  return NOTICE_STATUS.includes(order.status);
}

/** Hay aviso del comprador sin marca de lectura en el panel. */
export function needsBuyerNoteReview(order: {
  status: OrderStatus;
  buyerNote?: string;
  buyerNoteSeenAt?: string;
  history?: FlagEvent[];
}) {
  if (!order.buyerNote?.trim()) return false;
  if (order.buyerNoteSeenAt) return false;
  if (order.status === "cancelado") return false;
  if (cancelledByCustomer(order)) return false;
  return true;
}

export function buyerNoteQueueNote(order: { buyerNote?: string }) {
  const text = order.buyerNote?.trim() ?? "";
  if (!text) return "El cliente dejó un aviso. Léelo en el pedido. El total guardado no cambia.";
  const clipped = text.length > 120 ? `${text.slice(0, 117).trimEnd()}…` : text;
  return `${clipped} El total guardado no cambia.`;
}
