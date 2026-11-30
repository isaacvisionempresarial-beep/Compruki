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

export async function markCustomerNotice(id: string, intent: "avisar" | "quitar", actorName: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };

  if (intent === "quitar") {
    if (!current.customerNotifiedAt) return { error: null, order: current };
    const cleared: StoreOrder = { ...current };
    delete cleared.customerNotifiedAt;
    const order: StoreOrder = {
      ...cleared,
      history: [
        {
          id: newHistoryEventId(),
          at: bogotaNow(),
          actorName,
          summary: keptTotalNote("Quitó la marca de aviso al cliente."),
        },
        ...current.history,
      ],
    };
    await writeOrders(orders.map((item) => (item.id === id ? order : item)));
    return { error: null, order };
  }

  if (current.customerNotifiedAt) return { error: null, order: current };
  const order: StoreOrder = {
    ...current,
    customerNotifiedAt: bogotaNow(),
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: keptTotalNote("Marcó que avisó al cliente. Desde aquí no se envió el mensaje."),
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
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
    const order: StoreOrder = {
      ...cleared,
      history: [
        {
          id: newHistoryEventId(),
          at: bogotaNow(),
          actorName,
          summary: keptTotalNote("Quitó la marca de lectura del aviso del comprador."),
        },
        ...current.history,
      ],
    };
    await writeOrders(orders.map((item) => (item.id === id ? order : item)));
    return { error: null, order };
  }

  if (current.buyerNoteSeenAt) return { error: null, order: current };
  const order: StoreOrder = {
    ...current,
    buyerNoteSeenAt: bogotaNow(),
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: keptTotalNote("Marcó que leyó el aviso del comprador. El aviso sigue en el pedido."),
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}
