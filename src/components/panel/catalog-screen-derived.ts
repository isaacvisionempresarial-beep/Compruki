"use client";

import { useMemo } from "react";
import { type CatalogProduct } from "@/lib/catalog";
import { catalogDriftText, pendingSizeHolds, type StoreOrder } from "@/lib/store-order";
import {
  matchesCatalogProduct,
  type CatalogFilterId,
} from "@/components/panel/catalog-screen-shared";
import { buildCatalogRowDrift } from "@/components/panel/catalog-screen-derived-row-drift";
import { catalogProductMatchesQuery, skusFromOrders } from "@/components/panel/catalog-screen-derived-search";

export type { CatalogRowDrift } from "@/components/panel/catalog-screen-derived-types";

export function useCatalogScreenDerived({
  products,
  orders,
  query,
  filter,
  openQuestionCounts,
}: {
  products: CatalogProduct[];
  orders: StoreOrder[];
  query: string;
  filter: CatalogFilterId;
  openQuestionCounts: Record<string, number>;
}) {
  const skusInOrders = useMemo(() => skusFromOrders(orders), [orders]);

  const holds = useMemo(
    () =>
      pendingSizeHolds(
        orders,
        products.map((product) => ({
          sku: product.sku,
          variants: product.variants,
          sizeKind: product.sizeKind ?? null,
        })),
      ),
    [orders, products],
  );

  const rowDrift = useMemo(() => buildCatalogRowDrift(orders, products), [orders, products]);

  const driftText = useMemo(() => catalogDriftText(products, orders), [orders, products]);

  const searched = useMemo(
    () => products.filter((product) => catalogProductMatchesQuery({ product, query, holds, rowDrift, openQuestionCounts })),
    [products, query, holds, rowDrift, openQuestionCounts],
  );

  const visible = useMemo(
    () =>
      searched.filter((product) =>
        matchesCatalogProduct(product, filter, rowDrift.has(product.sku), openQuestionCounts[product.sku] ?? 0),
      ),
    [searched, filter, rowDrift, openQuestionCounts],
  );

  return { skusInOrders, holds, rowDrift, driftText, searched, visible };
}