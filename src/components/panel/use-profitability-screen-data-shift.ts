import { useMemo } from "react";
import { periodCostShiftNote, type CostGuide, type StoreOrder } from "@/lib/store-order";

export function useProfitabilityPeriodShift(
  spanOrders: StoreOrder[],
  orders: StoreOrder[],
  costGuides: CostGuide[],
) {
  return useMemo(() => {
    const seen = new Set(spanOrders.map((order) => order.number));
    return periodCostShiftNote(
      spanOrders,
      costGuides,
      "este período",
      orders.filter((order) => !seen.has(order.number)),
    );
  }, [costGuides, orders, spanOrders]);
}
