import { lineNeedsCatalogCost, type CostOrder } from "@/lib/order-costs-types";
import type { catalogCostLines } from "@/lib/order-costs-adopt";

const keep = (value: number | undefined, fill: number) => (typeof value === "number" ? value : fill);

/** Rellena con la ficha de hoy solo las cifras que faltan en cada línea. */
export function fillLinesWithCatalogCosts(order: CostOrder, gaps: ReturnType<typeof catalogCostLines>) {
  let gapIndex = 0;
  return order.lines.map((line) => {
    if (!lineNeedsCatalogCost(line)) return line;
    const row = gaps[gapIndex++];
    if (!row || !row.ready) return line;
    return { ...line, unitCost: keep(line.unitCost, row.cost), unitShipping: keep(line.unitShipping, row.shipping), unitCommissions: keep(line.unitCommissions, row.commissions) };
  });
}
