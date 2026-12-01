import { bogotaNow } from "@/lib/catalog";
import { type StoreOrder } from "@/lib/store-order";
import { keptTotalNote, newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";

function noteEvent(actorName: string, text: string) {
  return { id: newHistoryEventId(), at: bogotaNow(), actorName, summary: keptTotalNote(text) };
}
export async function markBuyerNoteSeen(id: string, intent: "leer" | "quitar", actorName: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };
  if (!current.buyerNote?.trim()) {
    return { error: "Este pedido no tiene aviso del comprador.", order: null };
  }
  if (intent === "quitar") {
    if (!current.buyerNoteSeenAt) return { error: null, order: current };
    const cleared: StoreOrder = { ...current };
    delete cleared.buyerNoteSeenAt;
    const text = "Quitó la marca de lectura del aviso del comprador.";
    const order: StoreOrder = { ...cleared, history: [noteEvent(actorName, text), ...current.history] };
    await writeOrders(orders.map((item) => (item.id === id ? order : item)));
    return { error: null, order };
  }
  if (current.buyerNoteSeenAt) return { error: null, order: current };
  const text = "Marcó que leyó el aviso del comprador. El aviso sigue en el pedido.";
  const order: StoreOrder = {
    ...current,
    buyerNoteSeenAt: bogotaNow(),
    history: [noteEvent(actorName, text), ...current.history],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}
