import type { StoredSkuLine } from "@/lib/order-drift-types";
import { accumulateFichaDrift } from "@/lib/order-drift-ficha-accumulate";

export function fichaDrift(
  lines: StoredSkuLine[],
  current: { price: number | null; cost: number | null; shipping: number | null; commissions: number | null },
) {
  const {
    priceNumbers,
    storedPrices,
    costNumbers,
    pendingNumbers,
    cancelNumbers,
    incidenceNumbers,
    returnedNumbers,
    costBuckets,
  } = accumulateFichaDrift(lines, current);
  return {
    priceNumbers,
    storedPrices,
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
