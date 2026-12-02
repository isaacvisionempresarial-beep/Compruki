import { formatCop } from "@/lib/format";
import type { FichaDrift } from "@/lib/order-drift-ficha-note-types";
export function fichaPriceParts(drift: FichaDrift, price: number | null): string[] {
  if (price === null || drift.priceNumbers.length === 0) return [];
  const count = drift.priceNumbers.length === 1 ? "1 pedido guardó" : `${drift.priceNumbers.length} pedidos guardaron`;
  const stored = drift.storedPrices.length === 1 ? formatCop(drift.storedPrices[0]) : "precios distintos";
  return [`La ficha está en ${formatCop(price)}. ${count} ${stored}. Guardar la ficha no reescribe el total. No es dinero cobrado.`];
}
export function fichaCostParts(drift: FichaDrift): string[] {
  if (drift.costFields.length === 0) return [];
  const today = drift.costFields.map((field) => `${field.label} en ${formatCop(field.current)}`).join(", ");
  const stored = drift.costFields.map((field) => `${field.label} en ${field.stored.length === 1 ? formatCop(field.stored[0]) : "cifras distintas"}`).join(", ");
  return [`La ficha hoy tiene ${today}. ${drift.costNumbers.length === 1 ? "Ese pedido guardó" : "Esos pedidos guardaron"} ${stored}. Guardar la ficha no lo reescribe. El total guardado no cambia.`];
}
