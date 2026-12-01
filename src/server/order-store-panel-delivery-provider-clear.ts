import { bogotaNow } from "@/lib/catalog";
import type { StoreOrder } from "@/lib/store-order";
import { keptTotalNote, newHistoryEventId, writeOrders } from "@/server/order-store-io";

export async function clearProviderRefOrder(
  orders: StoreOrder[],
  current: StoreOrder,
  id: string,
  actorName: string,
) {
  if (!current.providerRef) return { error: null, order: current };
  const cleared: StoreOrder = { ...current };
  delete cleared.providerRef;
  const order: StoreOrder = {
    ...cleared,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: keptTotalNote("Quitó el número de Dropi anotado a mano. La cola vuelve a quedar bloqueada, sin envío."),
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}
