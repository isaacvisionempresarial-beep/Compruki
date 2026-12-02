import { bogotaNow } from "@/lib/catalog";
import type { StoreOrder } from "@/lib/store-order";
import { newHistoryEventId } from "@/server/order-store-io";
type FreightInput = { actualShipping: number | null; returnFreight: number | null; collectionCost: number | null };
const invalidPesos = (value: number | null) => value !== null && (!Number.isInteger(value) || value < 0 || value > 5_000_000);
export function freightCheckError(current: StoreOrder, input: FreightInput): string | null {
  if (current.status !== "entregado" && current.status !== "devuelto") return "El flete se anota cuando el pedido está entregado o devuelto.";
  if (invalidPesos(input.actualShipping) || invalidPesos(input.returnFreight)) return "Escribe el flete en pesos, sin centavos, hasta $5.000.000.";
  return invalidPesos(input.collectionCost) ? "Escribe el recaudo en pesos, sin centavos, hasta $5.000.000." : null;
}
export function withFreightHistory(current: StoreOrder, next: StoreOrder, notes: string[], actorName: string): StoreOrder {
  const summary = `${notes.join(" ")} El total guardado no cambió. No es dinero cobrado.`;
  return { ...next, history: [{ id: newHistoryEventId(), at: bogotaNow(), actorName, summary }, ...current.history] };
}
