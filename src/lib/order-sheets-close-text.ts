/** Texto copiable de Cierre. */
import type { CloseBasis, CloseOrder, OrderSpan } from "@/lib/order-close";
import type { CostGuide } from "@/lib/order-costs";
import type { PriceGuide } from "@/lib/order-drift";
import type { SizeGuide } from "@/lib/order-size";
import { appendCloseProductSection } from "@/lib/order-sheets-close-products";
import { appendCloseSheetSummary } from "@/lib/order-sheets-close-text-summary";
import { closeSheetIntro, closeSheetOutro } from "@/lib/order-sheets-close-text-parts";
export function closeSheetText<T extends CloseOrder>(orders: T[], span: OrderSpan, basis: CloseBasis = "creados", guides: SizeGuide[] = [], priceGuides: PriceGuide[] = [], costGuides: CostGuide[] = [], rest: T[] = []) {
  const lines = closeSheetIntro(span, basis);
  appendCloseSheetSummary(lines, orders, span, priceGuides, costGuides, rest);
  appendCloseProductSection(lines, orders, span, guides, priceGuides, costGuides, rest);
  return closeSheetOutro(lines);
}
