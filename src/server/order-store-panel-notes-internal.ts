import { bogotaNow } from "@/lib/catalog";
import { validateInternalNote, type StoreOrder } from "@/lib/store-order";
import { keptTotalNote, newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";

export async function saveInternalNote(id: string, raw: string, actorName: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };

  const checked = validateInternalNote(raw);
  if (checked.error) return { error: checked.error, order: null };
  const nextNote = checked.value;
  const previous = current.internalNote ?? "";
  if ((nextNote ?? "") === previous) return { error: null, order: current };

  const stored: StoreOrder = { ...current };
  if (nextNote) stored.internalNote = nextNote;
  else delete stored.internalNote;

  const order: StoreOrder = {
    ...stored,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: keptTotalNote(nextNote ? (previous ? "Actualizó la nota interna." : "Anotó una nota interna.") : "Quitó la nota interna."),
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}