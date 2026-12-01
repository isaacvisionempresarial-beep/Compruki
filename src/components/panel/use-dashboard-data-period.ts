import { useMemo } from "react";
import { type Period } from "@/lib/demo-data";
import { useDashboardPeriodProductResults } from "@/components/panel/use-dashboard-data-period-products";
import {
  ordersInSpan,
  periodCostShiftNote,
  summarizeStoreOrders,
  widerPeriodWithResults,
  type CloseBasis,
  type CostGuide,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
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
}: {
  storeOrders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  today: string;
  storePeriod: Period;
  basis: CloseBasis;
  query: string;
}) {
  const storeInPeriod = useMemo(
    () => ordersInSpan(storeOrders, storePeriod, today, basis),
    [storeOrders, storePeriod, today, basis],
  );
  const storeSummary = useMemo(() => summarizeStoreOrders(storeInPeriod), [storeInPeriod]);
  const periodShift = useMemo(() => {
    const seen = new Set(storeInPeriod.map((order) => order.number));
    return periodCostShiftNote(storeInPeriod, costGuides, "este período", storeOrders.filter((order) => !seen.has(order.number)));
  }, [costGuides, storeInPeriod, storeOrders]);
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
