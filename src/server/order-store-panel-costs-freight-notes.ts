import { formatCop } from "@/lib/format";
import {
  collectionAmountSummary,
  shippingClearedSummary,
  type StoreOrder,
} from "@/lib/store-order";

export function applyFreightNotes(
  current: StoreOrder,
  input: { actualShipping: number | null; returnFreight: number | null; collectionCost: number | null },
) {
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

  return { next, notes };
}
