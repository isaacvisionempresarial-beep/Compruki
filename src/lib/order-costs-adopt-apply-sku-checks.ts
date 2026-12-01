import type { CostGuide, CostLine } from "@/lib/order-costs-types";

export function lineHasStoredCosts(line: CostLine) {
  return typeof line.unitCost === "number" || typeof line.unitShipping === "number" || typeof line.unitCommissions === "number";
}

export function lineDiffersFromGuide(line: CostLine, guide: CostGuide) {
  return (
    (typeof line.unitCost === "number" && line.unitCost !== guide.cost) ||
    (typeof line.unitShipping === "number" && line.unitShipping !== guide.shipping) ||
    (typeof line.unitCommissions === "number" && line.unitCommissions !== guide.commissions)
  );
}
