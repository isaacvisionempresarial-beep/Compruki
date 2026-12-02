import { bogotaNow } from "@/lib/catalog";
import { readOrders } from "@/server/order-store-io";
import { noteEvent, persist, unmarkBuyerNoteSeen } from "@/server/order-store-panel-notes-customer-buyer-persist";
export async function markBuyerNoteSeen(id: string, intent: "leer" | "quitar", actorName: string) {
  const orders = await readOrders(); const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };
  if (!current.buyerNote?.trim()) return { error: "Este pedido no tiene aviso del comprador.", order: null };
  if (intent === "quitar") return current.buyerNoteSeenAt ? unmarkBuyerNoteSeen(orders, current, actorName) : { error: null, order: current };
  if (current.buyerNoteSeenAt) return { error: null, order: current };
  return persist(orders, { ...current, buyerNoteSeenAt: bogotaNow(), history: [noteEvent(actorName, "Marcó que leyó el aviso del comprador. El aviso sigue en el pedido."), ...current.history] });
}
