import type { CostGuide, CostOrder } from "@/lib/order-costs-types";
import { lineNeedsCatalogCost } from "@/lib/order-costs-types";
import { catalogCostLines } from "@/lib/order-costs-adopt";
import { formatCop } from "@/lib/format";
import {
  orderMargin,
  orderRealizedMargin,
} from "@/lib/order-costs-margin-core";

export { previewMarginsWithFreight } from "@/lib/order-costs-margin-preview-freight";

export function previewMarginsWithCatalogCosts(order: CostOrder, guides: CostGuide[]) {
  const gaps = catalogCostLines(order, guides);
  if (gaps.length === 0 || gaps.some((row) => !row.ready)) return null;
  let gapIndex = 0;
  const lines = order.lines.map((line) => {
    if (!lineNeedsCatalogCost(line)) return line;
    const row = gaps[gapIndex++];
    if (!row || !row.ready) return line;
    return {
      ...line,
      unitCost: typeof line.unitCost === "number" ? line.unitCost : row.cost,
      unitShipping: typeof line.unitShipping === "number" ? line.unitShipping : row.shipping,
      unitCommissions: typeof line.unitCommissions === "number" ? line.unitCommissions : row.commissions,
    };
  });
  const draft = { ...order, lines };
  return {
    estimated: orderMargin(draft),
    realized: orderRealizedMargin(draft),
  };
}

export function costShiftPhrase(before: number | null, after: number) {
  if (before === null) return `hoy no cierra y quedaría en ${formatCop(after)}`;
  if (before === after) return `sigue en ${formatCop(after)}`;
  return `pasa de ${formatCop(before)} a ${formatCop(after)}`;
}
