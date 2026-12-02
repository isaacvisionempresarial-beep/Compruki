import type { CostGuide, CostOrder } from "@/lib/order-costs-types";
import { catalogCostLines } from "@/lib/order-costs-adopt";
import { orderMargin, orderRealizedMargin } from "@/lib/order-costs-margin-core";
import { fillLinesWithCatalogCosts } from "@/lib/order-costs-margin-preview-lines";
export { previewMarginsWithFreight } from "@/lib/order-costs-margin-preview-freight";
export { costShiftPhrase } from "@/lib/order-costs-margin-preview-phrase";
export function previewMarginsWithCatalogCosts(order: CostOrder, guides: CostGuide[]) {
  const gaps = catalogCostLines(order, guides);
  if (gaps.length === 0 || gaps.some((row) => !row.ready)) return null;
  const draft = { ...order, lines: fillLinesWithCatalogCosts(order, gaps) };
  return { estimated: orderMargin(draft), realized: orderRealizedMargin(draft) };
}
