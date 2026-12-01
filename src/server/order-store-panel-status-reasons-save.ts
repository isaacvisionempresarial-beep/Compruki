import { bogotaNow } from "@/lib/catalog";
import { validateCustomerReason, type StoreOrder } from "@/lib/store-order";
import { keptTotalNote, newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";

export async function saveOrderCustomerReason(
  id: string,
  rawReason: string,
  actorName: string,
  opts: { expectedStatus: "incidencia" | "devuelto"; wrongStatusError: string; historySummary: string },
) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null, saved: false };
  if (current.status !== opts.expectedStatus) {
    return { error: opts.wrongStatusError, order: null, saved: false };
  }

  const checked = validateCustomerReason(rawReason);
  if (checked.error || !checked.value) {
    return { error: checked.error ?? "Escribe el motivo para el cliente.", order: null, saved: false };
  }
  if ((current.customerReason ?? "") === checked.value) return { error: null, order: current, saved: false };

  const order: StoreOrder = {
    ...current,
    customerReason: checked.value,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: keptTotalNote(opts.historySummary),
      },
      ...current.history,
    ],
  };
  delete order.customerNotifiedAt;
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order, saved: true };
}
