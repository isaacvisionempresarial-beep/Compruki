import type { OrderStatus } from "@/lib/demo-data";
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