import { bogotaNow } from "@/lib/catalog";
import {
  canNoteDropiNumber,
  normalizeProviderRef,
  validateProviderRef,
  type StoreOrder,
} from "@/lib/store-order";
import { keptTotalNote, newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";

export async function saveProviderRef(id: string, raw: string | null, actorName: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };
  if (!canNoteDropiNumber(current)) {
    return { error: "Confirma el pedido antes de anotar un número de Dropi.", order: null };
  }

  if (raw === null) {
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

  const checked = validateProviderRef(raw);
  if (checked.error || !checked.value) return { error: checked.error ?? "Escribe el número que te dio Dropi.", order: null };
  if (normalizeProviderRef(current.providerRef ?? "") === checked.value) return { error: null, order: current };

  const order: StoreOrder = {
    ...current,
    providerRef: checked.value,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: keptTotalNote(`Anotó el número de Dropi cargado a mano: ${checked.value}. Desde aquí no se envió el pedido y la cola no lo reintentará.`),
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}