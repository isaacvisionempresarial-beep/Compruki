import { bogotaNow } from "@/lib/catalog";
import { type StoreOrder } from "@/lib/store-order";
import { keptTotalNote, newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";

function withNoticeHistory(current: StoreOrder, actorName: string, summary: string, patch: Partial<StoreOrder> = {}): StoreOrder {
  const event = { id: newHistoryEventId(), at: bogotaNow(), actorName, summary: keptTotalNote(summary) };
  return { ...current, ...patch, history: [event, ...current.history] };
}

export async function markCustomerNotice(id: string, intent: "avisar" | "quitar", actorName: string) {
  const orders = await readOrders(), current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };
  const removing = intent === "quitar";
  if (removing ? !current.customerNotifiedAt : current.customerNotifiedAt) return { error: null, order: current };
  const cleared: StoreOrder = { ...current }; delete cleared.customerNotifiedAt;
  const order = removing
    ? withNoticeHistory(cleared, actorName, "Quitó la marca de aviso al cliente.")
    : withNoticeHistory(current, actorName, "Marcó que avisó al cliente. Desde aquí no se envió el mensaje.", { customerNotifiedAt: bogotaNow() });
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}
