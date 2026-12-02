import type { CostGuide } from "@/lib/order-costs";
import type { DriftLine } from "@/lib/order-drift-types";
import { driftingNumbers, storedAmounts } from "@/lib/order-drift-cost-result-helpers";

export function costDriftFields(cost: CostGuide, lines: DriftLine[]) {
  return [
    { label: "el costo", current: cost.cost, stored: storedAmounts(lines, (line) => line.unitCost, cost.cost) },
    { label: "el envío estimado", current: cost.shipping, stored: storedAmounts(lines, (line) => line.unitShipping, cost.shipping) },
    { label: "las comisiones estimadas", current: cost.commissions, stored: storedAmounts(lines, (line) => line.unitCommissions, cost.commissions) },
  ].filter((field) => field.stored.length > 0);
}

export function costMovedNumbers(entries: Array<{ number: string; line: DriftLine }>, cost: CostGuide) {
  const moved = (value: unknown, today: number) => typeof value === "number" && value !== today;
  return driftingNumbers(entries, (line) => moved(line.unitCost, cost.cost) || moved(line.unitShipping, cost.shipping) || moved(line.unitCommissions, cost.commissions));
}
