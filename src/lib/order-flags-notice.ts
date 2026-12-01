/** Aviso al cliente y nota del comprador. */
import type { OrderStatus } from "@/lib/demo-data";
import { cancelledByCustomer, type FlagEvent } from "@/lib/order-flags-core";

const NOTICE_STATUS: OrderStatus[] = [
  "confirmado",
  "en_preparacion",
  "en_transporte",
  "entregado",
  "devuelto",
  "cancelado",
  "incidencia",
];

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
