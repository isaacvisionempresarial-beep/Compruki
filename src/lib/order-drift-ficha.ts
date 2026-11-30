import type { OrderStatus } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import type { StoredSkuLine } from "@/lib/order-drift-types";

export function fichaDrift(
  lines: StoredSkuLine[],
  current: { price: number | null; cost: number | null; shipping: number | null; commissions: number | null },
) {
  const priceNumbers: string[] = [];
  const storedPrices = new Set<number>();
  const costNumbers: string[] = [];
  const pendingNumbers: string[] = [];
  const cancelNumbers: string[] = [];
  const incidenceNumbers: string[] = [];
  const returnedNumbers: string[] = [];
  const holdLists: Partial<Record<OrderStatus, string[]>> = {
    pendiente_confirmacion: pendingNumbers,
    cancelado: cancelNumbers,
    incidencia: incidenceNumbers,
    devuelto: returnedNumbers,
  };
  const costBuckets = new Map<string, { label: string; current: number; stored: number[] }>();
  const remember = (key: string, label: string, currentValue: number | null, stored: number | undefined) => {
    if (currentValue === null || typeof stored !== "number" || stored === currentValue) return false;
    const field = costBuckets.get(key) ?? { label, current: currentValue, stored: [] };
    if (!field.stored.includes(stored)) field.stored.push(stored);
    costBuckets.set(key, field);
    return true;
  };
  for (const line of lines) {
    if (current.price !== null && line.unitPrice !== current.price) {
      if (!priceNumbers.includes(line.number)) priceNumbers.push(line.number);
      storedPrices.add(line.unitPrice);
    }
    const costDiffers =
      remember("cost", "el costo", current.cost, line.unitCost) ||
      remember("shipping", "el envío estimado", current.shipping, line.unitShipping) ||
      remember("commissions", "las comisiones estimadas", current.commissions, line.unitCommissions);
    if (costDiffers && !costNumbers.includes(line.number)) costNumbers.push(line.number);
    const drifted = priceNumbers.includes(line.number) || costNumbers.includes(line.number);
    const hold = line.status ? holdLists[line.status] : undefined;
    if (drifted && hold && !hold.includes(line.number)) hold.push(line.number);
  }
  return {
    priceNumbers,
    storedPrices: [...storedPrices],
    costNumbers,
    pendingNumbers,
    cancelNumbers,
    incidenceNumbers,
    returnedNumbers,
    costFields: ["cost", "shipping", "commissions"].flatMap((key) => {
      const field = costBuckets.get(key);
      return field ? [field] : [];
    }),
  };
}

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
  if (drift.pendingNumbers.length === 1) {
    parts.push(`${drift.pendingNumbers[0]} sigue pendiente y no entra al margen ni a la utilidad.`);
  } else if (drift.pendingNumbers.length > 1) {
    parts.push(`${drift.pendingNumbers.join(", ")} siguen pendientes y no entran al margen ni a la utilidad.`);
  }
  if (drift.cancelNumbers.length === 1) {
    parts.push(`${drift.cancelNumbers[0]} está cancelado y no entra al margen ni a la utilidad.`);
  } else if (drift.cancelNumbers.length > 1) {
    parts.push(`${drift.cancelNumbers.join(", ")} están cancelados y no entran al margen ni a la utilidad.`);
  }
  if (drift.incidenceNumbers.length === 1) {
    parts.push(`${drift.incidenceNumbers[0]} está en incidencia y no suma como venta confirmada mientras dure.`);
  } else if (drift.incidenceNumbers.length > 1) {
    parts.push(`${drift.incidenceNumbers.join(", ")} están en incidencia y no suman como venta confirmada mientras dure.`);
  }
  if (drift.returnedNumbers.length === 1) {
    parts.push(`${drift.returnedNumbers[0]} está devuelto y el total guardado no entra a la utilidad.`);
  } else if (drift.returnedNumbers.length > 1) {
    parts.push(`${drift.returnedNumbers.join(", ")} están devueltos y el total guardado no entra a la utilidad.`);
  }
  return parts.join(" ");
}