import { lineNeedsCatalogCost, type CostOrder } from "@/lib/order-costs-types";
import type { catalogCostLines } from "@/lib/order-costs-adopt";

/** Rellena con la ficha de hoy solo las cifras que faltan en cada línea. */
export function fillLinesWithCatalogCosts(order: CostOrder, gaps: ReturnType<typeof catalogCostLines>) {
  let gapIndex = 0;
  return order.lines.map((line) => {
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
}
