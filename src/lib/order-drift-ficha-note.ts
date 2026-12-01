import { formatCop } from "@/lib/format";
import { fichaDriftHoldParts } from "@/lib/order-drift-ficha-note-holds";

export function fichaDriftNote(
  drift: {
    priceNumbers: string[];
    storedPrices: number[];
    costNumbers: string[];
    pendingNumbers: string[];
    cancelNumbers: string[];
    incidenceNumbers: string[];
    returnedNumbers: string[];
    costFields: Array<{ label: string; current: number; stored: number[] }>;
  },
  price: number | null,
) {
  const parts: string[] = [];
  if (price !== null && drift.priceNumbers.length > 0) {
    const count = drift.priceNumbers.length === 1 ? "1 pedido guardó" : `${drift.priceNumbers.length} pedidos guardaron`;
    const stored = drift.storedPrices.length === 1 ? formatCop(drift.storedPrices[0]) : "precios distintos";
    parts.push(
      `La ficha está en ${formatCop(price)}. ${count} ${stored}. Guardar la ficha no reescribe el total. No es dinero cobrado.`,
    );
  }
  if (drift.costFields.length > 0) {
    const today = drift.costFields.map((field) => `${field.label} en ${formatCop(field.current)}`).join(", ");
    const stored = drift.costFields
      .map((field) => `${field.label} en ${field.stored.length === 1 ? formatCop(field.stored[0]) : "cifras distintas"}`)
      .join(", ");
    const who = drift.costNumbers.length === 1 ? "Ese pedido guardó" : "Esos pedidos guardaron";
    parts.push(`La ficha hoy tiene ${today}. ${who} ${stored}. Guardar la ficha no lo reescribe. El total guardado no cambia.`);
  }
  parts.push(...fichaDriftHoldParts(drift));
  return parts.join(" ");
}
