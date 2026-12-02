"use client";

import { useMemo } from "react";
import { type Period } from "@/lib/demo-data";
import { useProfitabilityPeriodShift } from "@/components/panel/use-profitability-screen-data-shift";
import { ordersInSpan, pendingSizeHolds, resultsByProduct, widerPeriodWithResults, type CloseBasis, type CostGuide, type SizeGuide, type StoreOrder } from "@/lib/store-order";

export function useProfitabilityScreenDataSpan({ orders, today, storePeriod, basis, guides, costGuides }: { orders: StoreOrder[]; today: string; storePeriod: Period; basis: CloseBasis; guides: SizeGuide[]; costGuides: CostGuide[] }) {
  const holds = useMemo(() => pendingSizeHolds(orders, guides), [orders, guides]);
  const spanOrders = useMemo(() => ordersInSpan(orders, storePeriod, today, basis), [orders, storePeriod, today, basis]);
  const periodShift = useProfitabilityPeriodShift(spanOrders, orders, costGuides);
  const results = useMemo(() => resultsByProduct(spanOrders, guides), [spanOrders, guides]);
  const wider = results.length === 0 ? widerPeriodWithResults(orders, storePeriod, guides, today, basis) : null;
  return { holds, spanOrders, periodShift, results, wider };
}
