/** Aviso al cliente y nota del comprador. */
import type { OrderStatus } from "@/lib/demo-data";
import { cancelledByCustomer, type FlagEvent } from "@/lib/order-flags-core";
export { buyerNoteQueueNote } from "@/lib/order-flags-notice-queue";
const NOTICE_STATUS: OrderStatus[] = ["confirmado", "en_preparacion", "en_transporte", "entregado", "devuelto", "cancelado", "incidencia"];
export function needsCustomerNotice(order: { status: OrderStatus; customerNotifiedAt?: string; history?: FlagEvent[] }) { if (order.customerNotifiedAt || cancelledByCustomer(order)) return false; return NOTICE_STATUS.includes(order.status); }
/** Hay aviso del comprador sin marca de lectura en el panel. */
export function needsBuyerNoteReview(order: { status: OrderStatus; buyerNote?: string; buyerNoteSeenAt?: string; history?: FlagEvent[] }) {
  if (!order.buyerNote?.trim()) return false;
  if (order.buyerNoteSeenAt) return false;
  if (order.status === "cancelado") return false;
  if (cancelledByCustomer(order)) return false;
  return true;
}
