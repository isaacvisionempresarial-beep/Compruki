import type { CostGuide, CostOrder } from "@/lib/order-costs-types";
import { catalogCostLines } from "@/lib/order-costs-adopt";
import { formatCop } from "@/lib/format";
import { orderMargin, orderRealizedMargin } from "@/lib/order-costs-margin-core";
import { fillLinesWithCatalogCosts } from "@/lib/order-costs-margin-preview-lines";

export { previewMarginsWithFreight } from "@/lib/order-costs-margin-preview-freight";

export function previewMarginsWithCatalogCosts(order: CostOrder, guides: CostGuide[]) {
  const gaps = catalogCostLines(order, guides);
  if (gaps.length === 0 || gaps.some((row) => !row.ready)) return null;
  const draft = { ...order, lines: fillLinesWithCatalogCosts(order, gaps) };
  return { estimated: orderMargin(draft), realized: orderRealizedMargin(draft) };
}

export function costShiftPhrase(before: number | null, after: number) {
  if (before === null) return `hoy no cierra y quedaría en ${formatCop(after)}`;
  if (before === after) return `sigue en ${formatCop(after)}`;
  return `pasa de ${formatCop(before)} a ${formatCop(after)}`;
}
