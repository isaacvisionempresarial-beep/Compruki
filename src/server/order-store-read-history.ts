import { bogotaNow } from "@/lib/catalog";
import type { StoreOrder } from "@/lib/store-order";
import { newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";

/** Anota el historial del pedido. No toca el total, el estado ni el número de Dropi. */
export async function appendOrderHistory(id: string, summary: string, actorName: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };
  const order: StoreOrder = {
    ...current,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary,
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}
