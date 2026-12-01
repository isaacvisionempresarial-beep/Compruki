"use client";

import { useMemo } from "react";
import type { CatalogProduct } from "@/lib/catalog";
import { type Period } from "@/lib/demo-data";
import { usePanelQuery } from "@/components/panel/panel-shell";
import { outsideCopyNote, periodCostPreview } from "@/components/panel/profitability-screen-shared";
import {
  ordersInSpan,
  pendingSizeHolds,
  periodCostShiftNote,
  resultDriftNote,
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
  const guides = useMemo(
    () => products.map((product) => ({ sku: product.sku, variants: product.variants, sizeKind: product.sizeKind ?? null })),
    [products],
  );
  const priceGuides = useMemo(() => products.map((product) => ({ sku: product.sku, price: product.price })), [products]);
  const costGuides = useMemo(
    () =>
      products.map((product) => ({
        sku: product.sku,
        cost: product.cost,
        shipping: product.shipping,
        commissions: product.commissions,
      })),
    [products],
  );
  const holds = useMemo(() => pendingSizeHolds(orders, guides), [orders, guides]);
  const spanOrders = useMemo(() => ordersInSpan(orders, storePeriod, today, basis), [orders, storePeriod, today, basis]);
  const periodShift = useMemo(() => {
    const seen = new Set(spanOrders.map((order) => order.number));
    return periodCostShiftNote(spanOrders, costGuides, "este período", orders.filter((order) => !seen.has(order.number)));
  }, [costGuides, orders, spanOrders]);
  const results = useMemo(() => resultsByProduct(spanOrders, guides), [spanOrders, guides]);
  const wider = results.length === 0 ? widerPeriodWithResults(orders, storePeriod, guides, today, basis) : null;
  const visible = results.filter(
    (row) =>
      !query ||
      row.title.toLocaleLowerCase("es").includes(query) ||
      row.sku.toLocaleLowerCase("es").includes(query) ||
      row.sources.some((source) => source.number.toLocaleLowerCase("es").includes(query)) ||
      resultDriftNote(spanOrders, row.sku, priceGuides, costGuides).toLocaleLowerCase("es").includes(query) ||
      periodCostPreview(spanOrders, orders, row.sku, costGuides).toLocaleLowerCase("es").includes(query) ||
      outsideCopyNote(orders, row.sku, costGuides).toLocaleLowerCase("es").includes(query),
  );

  return { guides, priceGuides, costGuides, holds, spanOrders, periodShift, results, wider, visible };
}