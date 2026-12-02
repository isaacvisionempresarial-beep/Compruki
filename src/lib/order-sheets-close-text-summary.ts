import type { CloseOrder, OrderSpan } from "@/lib/order-close";
import type { CostGuide } from "@/lib/order-costs";
import type { PriceGuide } from "@/lib/order-drift";
import { appendCloseDriftLines } from "@/lib/order-sheets-close-drifts";
import { appendClosePeriodShift } from "@/lib/order-sheets-close-products";
import { appendCloseExtras } from "@/lib/order-sheets-close-text-extras";
import { appendCloseSummaryMetrics } from "@/lib/order-sheets-close-text-metrics";
export function appendCloseSheetSummary<T extends CloseOrder>(lines: string[], orders: T[], span: OrderSpan, priceGuides: PriceGuide[], costGuides: CostGuide[], rest: T[]) {
  appendCloseDriftLines(lines, orders, priceGuides, costGuides);
  const summary = appendCloseSummaryMetrics(lines, orders);
  appendClosePeriodShift(lines, orders, span, costGuides, rest);
  appendCloseExtras(lines, summary);
}
