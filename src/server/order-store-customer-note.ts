import { bogotaNow } from "@/lib/catalog";
import { validateBuyerNote, type StoreOrder } from "@/lib/store-order";
import { keptTotalNote, newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";

export async function saveBuyerNoteByCustomer(id: string, token: string, raw: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current || !token || current.viewToken !== token) return { error: "No encontré ese pedido.", order: null };
  if (current.status !== "pendiente_confirmacion") {
    return { error: "La tienda ya está atendiendo este pedido. Para avisarle, escríbele.", order: null };
  }

  const checked = validateBuyerNote(raw);
  if (checked.error || checked.value === null) return { error: checked.error ?? "No se pudo guardar el aviso.", order: null };
  const previous = current.buyerNote?.trim() ?? "";
  if (checked.value === previous) return { error: null, order: current };

  const order: StoreOrder = {
    ...current,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName: current.customerName,
        summary: keptTotalNote(
          checked.value
            ? previous
              ? "Actualizó el aviso para la tienda."
              : "Dejó un aviso para la tienda."
            : "Quitó el aviso para la tienda.",
        ),
      },
      ...current.history,
    ],
  };
  if (checked.value) order.buyerNote = checked.value;
  else delete order.buyerNote;
  delete order.buyerNoteSeenAt;
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}
