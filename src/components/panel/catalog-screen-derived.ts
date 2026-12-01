"use client";

import { useMemo } from "react";
import { catalogDriftText, pendingSizeHolds } from "@/lib/store-order";
import {
  matchesCatalogProduct,
} from "@/components/panel/catalog-screen-shared";
import { buildCatalogRowDrift } from "@/components/panel/catalog-screen-derived-row-drift";
import { catalogProductMatchesQuery, skusFromOrders } from "@/components/panel/catalog-screen-derived-search";
import type { UseCatalogScreenDerivedProps } from "@/components/panel/catalog-screen-derived-props";

export type { CatalogRowDrift } from "@/components/panel/catalog-screen-derived-types";

export function useCatalogScreenDerived({
  products,
  orders,
  query,
  filter,
  openQuestionCounts,
}: UseCatalogScreenDerivedProps) {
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