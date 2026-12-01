import type { StoredSkuLine } from "@/lib/order-drift-types";
import { accumulateFichaDrift } from "@/lib/order-drift-ficha-accumulate";

export function fichaDrift(
  lines: StoredSkuLine[],
  current: { price: number | null; cost: number | null; shipping: number | null; commissions: number | null },
) {
  const { costBuckets, ...rest } = accumulateFichaDrift(lines, current);
  return {
    ...rest,
    costFields: ["cost", "shipping", "commissions"].flatMap((key) => {
      const field = costBuckets.get(key);
      return field ? [field] : [];
    }),
  };
}
