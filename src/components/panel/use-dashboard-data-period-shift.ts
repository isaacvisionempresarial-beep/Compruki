import { useMemo } from "react";
import { periodCostShiftNote, type CostGuide, type StoreOrder } from "@/lib/store-order";

export function useDashboardPeriodShift(
  storeInPeriod: StoreOrder[],
  storeOrders: StoreOrder[],
  costGuides: CostGuide[],
) {
  return useMemo(() => {
    const seen = new Set(storeInPeriod.map((order) => order.number));
    return periodCostShiftNote(
      storeInPeriod,
      costGuides,
      "este período",
      storeOrders.filter((order) => !seen.has(order.number)),
    );
  }, [costGuides, storeInPeriod, storeOrders]);
}
