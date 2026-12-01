import type { CostGuide } from "@/lib/order-costs";
import type { PriceGuide } from "@/lib/order-drift-types";
import {
  resultEntries,
  type ResultOrder,
} from "@/lib/order-drift-cost-result-helpers";
import {
  costDriftParts,
  priceDriftParts,
} from "@/lib/order-drift-cost-result-parts";

export function resultDriftNote(
  orders: ResultOrder[],
  sku: string,
  priceGuides: PriceGuide[] = [],
  costGuides: CostGuide[] = [],
) {
  const entries = resultEntries(orders, sku);
  const lines = entries.map((entry) => entry.line);
  if (lines.length === 0) return "";
  return [
    ...priceDriftParts(entries, lines, sku, priceGuides),
    ...costDriftParts(entries, lines, sku, costGuides),
  ].join(" ");
}
