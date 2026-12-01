import { useMemo } from "react";
import { useDashboardPeriodProductResults } from "@/components/panel/use-dashboard-data-period-products";
import { useDashboardPeriodShift } from "@/components/panel/use-dashboard-data-period-shift";
import type { UseDashboardDataPeriodArgs } from "@/components/panel/use-dashboard-data-period-args";
import {
  ordersInSpan,
  summarizeStoreOrders,
  widerPeriodWithResults,
} from "@/lib/store-order";

export function useDashboardDataPeriod({
  storeOrders,
  sizeGuides,
  priceGuides,
  costGuides,
  today,
  storePeriod,
  basis,
  query,
}: UseDashboardDataPeriodArgs) {
  const storeInPeriod = useMemo(
    () => ordersInSpan(storeOrders, storePeriod, today, basis),
    [storeOrders, storePeriod, today, basis],
  );
  const storeSummary = useMemo(() => summarizeStoreOrders(storeInPeriod), [storeInPeriod]);
  const periodShift = useDashboardPeriodShift(storeInPeriod, storeOrders, costGuides);
  const { productRows, productResults } = useDashboardPeriodProductResults({
    storeInPeriod,
    storeOrders,
    sizeGuides,
    priceGuides,
    costGuides,
    query,
  });
  const widerStorePeriod =
    productRows.length === 0 ? widerPeriodWithResults(storeOrders, storePeriod, sizeGuides, today, basis) : null;

  return {
    storeInPeriod,
    storeSummary,
    periodShift,
    productRows,
    widerStorePeriod,
    productResults,
  };
}