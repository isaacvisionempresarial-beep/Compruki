import type { CostLine } from "@/lib/order-costs-types";
import { orderRealizedMargin } from "@/lib/order-costs-margin-realized";

export { orderRealizedMargin };
export { appliedCollectionCost, recordedReturnFreight } from "@/lib/order-costs-margin-applied";

export function lineMargin(line: CostLine) {
  const { unitCost: cost, unitShipping: shipping, unitCommissions: commissions } = line;
  if (typeof cost !== "number" || typeof shipping !== "number" || typeof commissions !== "number") return null;
  return (line.unitPrice - cost - shipping - commissions) * line.quantity;
}

export function orderMargin(order: { lines: CostLine[] }) {
  let sum = 0;
  for (const line of order.lines) {
    const margin = lineMargin(line);
    if (margin === null) return null;
    sum += margin;
  }
  return sum;
}
