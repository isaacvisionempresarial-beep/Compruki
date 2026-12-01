import type { CloseOrder, OrderSpan } from "@/lib/order-close";
import type { CostGuide } from "@/lib/order-costs";
import { periodCostShiftNote } from "@/lib/order-sku-cost";

export function appendClosePeriodShift<T extends CloseOrder>(
  lines: string[], orders: T[], span: OrderSpan, costGuides: CostGuide[], rest: T[],
) {
  const periodShift = periodCostShiftNote(orders, costGuides, span === "todo" ? "" : "este período", span === "todo" ? [] : rest);
  if (periodShift) lines.push(periodShift);
}
