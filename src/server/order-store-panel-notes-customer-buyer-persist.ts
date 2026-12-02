import { bogotaNow } from "@/lib/catalog";
import type { StoreOrder } from "@/lib/store-order";
import { keptTotalNote, newHistoryEventId, writeOrders } from "@/server/order-store-io";
export const noteEvent = (actorName: string, text: string) => ({ id: newHistoryEventId(), at: bogotaNow(), actorName, summary: keptTotalNote(text) });
export async function persist(orders: StoreOrder[], order: StoreOrder) { await writeOrders(orders.map((item) => (item.id === order.id ? order : item))); return { error: null, order }; }
export function unmarkBuyerNoteSeen(orders: StoreOrder[], current: StoreOrder, actorName: string) {
  const { buyerNoteSeenAt: _seen, ...rest } = current;
  return persist(orders, { ...rest, history: [noteEvent(actorName, "Quitó la marca de lectura del aviso del comprador."), ...current.history] });
}
