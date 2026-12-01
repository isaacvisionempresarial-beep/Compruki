import { bogotaNow } from "@/lib/catalog";
import { type StoreOrder } from "@/lib/store-order";
import { keptTotalNote, newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";

const noteEvent = (actorName: string, text: string) => ({ id: newHistoryEventId(), at: bogotaNow(), actorName, summary: keptTotalNote(text) });
async function persist(orders: StoreOrder[], order: StoreOrder) { await writeOrders(orders.map((item) => (item.id === order.id ? order : item))); return { error: null, order }; }

export async function markBuyerNoteSeen(id: string, intent: "leer" | "quitar", actorName: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };
  if (!current.buyerNote?.trim()) return { error: "Este pedido no tiene aviso del comprador.", order: null };
  if (intent === "quitar") {
    if (!current.buyerNoteSeenAt) return { error: null, order: current };
    const order: StoreOrder = { ...current, history: [noteEvent(actorName, "Quitó la marca de lectura del aviso del comprador."), ...current.history] }; delete order.buyerNoteSeenAt;
    return persist(orders, order);
  }
  if (current.buyerNoteSeenAt) return { error: null, order: current };
  const order: StoreOrder = { ...current, buyerNoteSeenAt: bogotaNow(), history: [noteEvent(actorName, "Marcó que leyó el aviso del comprador. El aviso sigue en el pedido."), ...current.history] };
  return persist(orders, order);
}
