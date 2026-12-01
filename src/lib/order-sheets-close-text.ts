/** Texto copiable de Cierre. */
import type { CloseBasis, CloseOrder, OrderSpan } from "@/lib/order-close";
import type { CostGuide } from "@/lib/order-costs";
import type { PriceGuide } from "@/lib/order-drift";
import type { SizeGuide } from "@/lib/order-size";
import { appendCloseDriftLines } from "@/lib/order-sheets-close-drifts";
import { appendClosePeriodShift, appendCloseProductSection } from "@/lib/order-sheets-close-products";
import { appendCloseExtras } from "@/lib/order-sheets-close-text-extras";
import { appendCloseSummaryMetrics } from "@/lib/order-sheets-close-text-metrics";
import { closeSheetIntro, closeSheetOutro } from "@/lib/order-sheets-close-text-parts";

export function closeSheetText<T extends CloseOrder>(orders: T[], span: OrderSpan, basis: CloseBasis = "creados", guides: SizeGuide[] = [], priceGuides: PriceGuide[] = [], costGuides: CostGuide[] = [], rest: T[] = []) {
  const lines = closeSheetIntro(span, basis);
  appendCloseDriftLines(lines, orders, priceGuides, costGuides);
  const summary = appendCloseSummaryMetrics(lines, orders);
  appendClosePeriodShift(lines, orders, span, costGuides, rest);
  appendCloseExtras(lines, summary);
  appendCloseProductSection(lines, orders, span, guides, priceGuides, costGuides, rest);
  return closeSheetOutro(lines);
}
