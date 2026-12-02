import { bogotaNow } from "@/lib/catalog";
import type { StoreOrder } from "@/lib/store-order";
import { keptTotalNote, newHistoryEventId } from "@/server/order-store-io";
export function buildBuyerNoteOrder(current: StoreOrder, value: string, previous: string): StoreOrder {
  const summary = keptTotalNote(value ? (previous ? "Actualizó el aviso para la tienda." : "Dejó un aviso para la tienda.") : "Quitó el aviso para la tienda.");
  const order: StoreOrder = { ...current, history: [{ id: newHistoryEventId(), at: bogotaNow(), actorName: current.customerName, summary }, ...current.history] };
  if (value) order.buyerNote = value; else delete order.buyerNote;
  delete order.buyerNoteSeenAt;
  return order;
}
