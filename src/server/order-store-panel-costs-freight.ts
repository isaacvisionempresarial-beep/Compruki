import { bogotaNow } from "@/lib/catalog";
import { formatCop } from "@/lib/format";
import {
  collectionAmountSummary,
  shippingClearedSummary,
  type StoreOrder,
} from "@/lib/store-order";
import { newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";

function invalidPesos(value: number | null) {
  return value !== null && (!Number.isInteger(value) || value < 0 || value > 5_000_000);
}

export async function saveFreight(
  id: string,
  input: { actualShipping: number | null; returnFreight: number | null; collectionCost: number | null },
  actorName: string,
) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };
  if (current.status !== "entregado" && current.status !== "devuelto") {
    return { error: "El flete se anota cuando el pedido está entregado o devuelto.", order: null };
  }
  if (invalidPesos(input.actualShipping) || invalidPesos(input.returnFreight)) {
    return { error: "Escribe el flete en pesos, sin centavos, hasta $5.000.000.", order: null };
  }
  if (invalidPesos(input.collectionCost)) {
    return { error: "Escribe el recaudo en pesos, sin centavos, hasta $5.000.000.", order: null };
  }

  const next: StoreOrder = { ...current };
  const notes: string[] = [];

  if (current.status === "entregado" && input.actualShipping !== (current.actualShipping ?? null)) {
    if (input.actualShipping === null) {
      delete next.actualShipping;
      notes.push(shippingClearedSummary(next));
    } else {
      next.actualShipping = input.actualShipping;
      notes.push(`Anotó el flete real del envío en ${formatCop(input.actualShipping)}.`);
    }
  }

  if (current.status === "entregado" && current.collected && input.collectionCost !== (current.collectionCost ?? null)) {
    if (input.collectionCost === null) {
      delete next.collectionCost;
      notes.push(collectionAmountSummary(next, null));
    } else {
      next.collectionCost = input.collectionCost;
      notes.push(collectionAmountSummary(next, input.collectionCost));
    }
  }

  if (current.status === "devuelto" && input.returnFreight !== (current.returnFreight ?? null)) {
    if (input.returnFreight === null) {
      delete next.returnFreight;
      notes.push("Quitó el flete de la devolución.");
    } else {
      next.returnFreight = input.returnFreight;
      notes.push(`Anotó el flete de la devolución en ${formatCop(input.returnFreight)}. Resta de la utilidad realizada.`);
    }
  }

  if (notes.length === 0) return { error: null, order: current };

  const order: StoreOrder = {
    ...next,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary: `${notes.join(" ")} El total guardado no cambió. No es dinero cobrado.`,
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}