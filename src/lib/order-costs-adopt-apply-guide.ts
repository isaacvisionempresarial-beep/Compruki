import type { CostGuide, CostLine } from "@/lib/order-costs-types";
import { lineNeedsCatalogCost } from "@/lib/order-costs-types";

export { collectedWithoutCost, needsCatalogCost } from "@/lib/order-costs-adopt-apply-needs";

export function readyCostGuide(guide: CostGuide | undefined): guide is CostGuide {
  const valid = (value: number) => Number.isInteger(value) && value >= 0;
  return Boolean(guide && valid(guide.cost) && valid(guide.shipping) && valid(guide.commissions));
}

export function catalogCostLines(order: { lines: CostLine[] }, guides: CostGuide[]) {
  return order.lines.filter(lineNeedsCatalogCost).map((line) => {
    const guide = guides.find((item) => item.sku === line.sku);
    if (!readyCostGuide(guide)) return { title: line.title, sku: line.sku, ready: false as const };
    return { title: line.title, sku: line.sku, ready: true as const, cost: guide.cost, shipping: guide.shipping, commissions: guide.commissions };
  });
}
