import type { CloseOrder, ProductResult } from "@/lib/order-close-types";

export function emptyProductResult(line: CloseOrder["lines"][number]): ProductResult {
  return {
    sku: line.sku,
    title: line.title,
    confirmedUnits: 0,
    confirmedAmount: 0,
    estimatedMargin: 0,
    estimatedMissingUnits: 0,
    realizedUnits: 0,
    realizedMargin: 0,
    realizedMissingUnits: 0,
    returnedUnits: 0,
    returnedAmount: 0,
    returnFreight: 0,
    sizes: [],
    sources: [],
  };
}
