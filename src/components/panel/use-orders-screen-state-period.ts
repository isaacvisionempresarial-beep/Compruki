"use client";

import { useMemo } from "react";
import {
  periodCostShiftNote,
  type CostGuide,
  type OrderSpan,
  type StoreOrder,
} from "@/lib/store-order";

export function useOrdersScreenPeriodShift(
  orders: StoreOrder[],
  spanOrders: StoreOrder[],
  costGuides: CostGuide[],
  span: OrderSpan,
) {
  return useMemo(() => {
    const seen = new Set(spanOrders.map((order) => order.number));
    return periodCostShiftNote(
      spanOrders,
      costGuides,
      span === "todo" ? "" : "este período",
      span === "todo" ? [] : orders.filter((order) => !seen.has(order.number)),
    );
  }, [costGuides, orders, span, spanOrders]);
}
