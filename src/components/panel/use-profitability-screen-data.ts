"use client";

import { useMemo } from "react";
import type { CatalogProduct } from "@/lib/catalog";
import { type Period } from "@/lib/demo-data";
import { usePanelQuery } from "@/components/panel/panel-shell";
import {
  filterProfitabilityVisible,
  profitabilityGuidesFromProducts,
} from "@/components/panel/use-profitability-screen-data-visible";
import { useProfitabilityPeriodShift } from "@/components/panel/use-profitability-screen-data-shift";
import {
  ordersInSpan,
  pendingSizeHolds,
  resultsByProduct,
  widerPeriodWithResults,
  type CloseBasis,
  type StoreOrder,
} from "@/lib/store-order";

export function useProfitabilityScreenData({
  products,
  orders,
  today,
  storePeriod,
  basis,
}: {
  products: CatalogProduct[];
  orders: StoreOrder[];
  today: string;
  storePeriod: Period;
  basis: CloseBasis;
}) {
  const query = usePanelQuery().trim().toLocaleLowerCase("es");
  const { guides, priceGuides, costGuides } = useMemo(
    () => profitabilityGuidesFromProducts(products),
    [products],
  );
  const holds = useMemo(() => pendingSizeHolds(orders, guides), [orders, guides]);
  const spanOrders = useMemo(() => ordersInSpan(orders, storePeriod, today, basis), [orders, storePeriod, today, basis]);
  const periodShift = useProfitabilityPeriodShift(spanOrders, orders, costGuides);
  const results = useMemo(() => resultsByProduct(spanOrders, guides), [spanOrders, guides]);
  const wider = results.length === 0 ? widerPeriodWithResults(orders, storePeriod, guides, today, basis) : null;
  const visible = filterProfitabilityVisible(results, query, spanOrders, orders, priceGuides, costGuides);

  return { guides, priceGuides, costGuides, holds, spanOrders, periodShift, results, wider, visible };
}
