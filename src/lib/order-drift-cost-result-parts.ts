import { formatCop } from "@/lib/format";
import type { DriftLine, PriceGuide } from "@/lib/order-drift-types";
import {
  driftingNumbers,
  orderPhrase,
  storedAmounts,
} from "@/lib/order-drift-cost-result-helpers";

export { costDriftParts } from "@/lib/order-drift-cost-result-cost-parts";

type Entry = { number: string; line: DriftLine };

export function priceDriftParts(
  entries: Entry[],
  lines: DriftLine[],
  sku: string,
  priceGuides: PriceGuide[],
) {
  const price = priceGuides.find((guide) => guide.sku === sku);
  if (!price) return [];
  const stored = storedAmounts(lines, (line) => line.unitPrice, price.price);
  const numbers = driftingNumbers(entries, (line) => line.unitPrice !== price.price);
  const who = `${orderPhrase(numbers)} ${numbers.length === 1 ? "guardó" : "guardaron"}`;
  if (stored.length === 1) {
    return [
      `La ficha hoy está en ${formatCop(price.price)}. ${who} ${formatCop(stored[0])}. El margen estimado y la utilidad siguen con el precio guardado. Cambiar la ficha no los reescribe. No es dinero cobrado.`,
    ];
  }
  if (stored.length > 1) {
    return [
      `La ficha hoy está en ${formatCop(price.price)}. ${who} precios distintos. El margen estimado y la utilidad siguen con el precio guardado. Cambiar la ficha no los reescribe. No es dinero cobrado.`,
    ];
  }
  return [];
}
