"use client";

import { useMemo } from "react";
import { matchesOrder } from "@/components/panel/orders-screen-shared";
import type { UseOrdersScreenStateProps } from "@/components/panel/use-orders-screen-state-props";
import type { StoreOrder } from "@/lib/store-order";

export function useOrdersScreenSearched(
  spanOrders: StoreOrder[],
  query: string,
  { sizeGuides, priceGuides, costGuides }: Pick<UseOrdersScreenStateProps, "sizeGuides" | "priceGuides" | "costGuides">,
) {
  return useMemo(
    () =>
      spanOrders.filter((order) => matchesOrder(order, query, sizeGuides, priceGuides, costGuides)),
    [spanOrders, query, sizeGuides, priceGuides, costGuides],
  );
}
