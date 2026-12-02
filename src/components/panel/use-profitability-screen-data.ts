"use client";

import { useMemo } from "react";
import type { CatalogProduct } from "@/lib/catalog";
import { type Period } from "@/lib/demo-data";
import { usePanelQuery } from "@/components/panel/panel-shell";
import { filterProfitabilityVisible, profitabilityGuidesFromProducts } from "@/components/panel/use-profitability-screen-data-visible";
import { useProfitabilityScreenDataSpan } from "@/components/panel/use-profitability-screen-data-span";
import type { CloseBasis, StoreOrder } from "@/lib/store-order";

export function useProfitabilityScreenData({ products, orders, today, storePeriod, basis }: { products: CatalogProduct[]; orders: StoreOrder[]; today: string; storePeriod: Period; basis: CloseBasis }) {
  const query = usePanelQuery().trim().toLocaleLowerCase("es"); const { guides, priceGuides, costGuides } = useMemo(() => profitabilityGuidesFromProducts(products), [products]);
  const { holds, spanOrders, periodShift, results, wider } = useProfitabilityScreenDataSpan({ orders, today, storePeriod, basis, guides, costGuides });
  const visible = filterProfitabilityVisible(results, query, spanOrders, orders, priceGuides, costGuides);
  return { guides, priceGuides, costGuides, holds, spanOrders, periodShift, results, wider, visible };
}
