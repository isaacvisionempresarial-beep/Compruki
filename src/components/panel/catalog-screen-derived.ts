"use client";

import { useMemo } from "react";
import { matchesCatalogProduct } from "@/components/panel/catalog-screen-shared";
import { catalogProductMatchesQuery } from "@/components/panel/catalog-screen-derived-search";
import { useCatalogScreenDerivedBase } from "@/components/panel/use-catalog-screen-derived-base";
import type { UseCatalogScreenDerivedProps } from "@/components/panel/catalog-screen-derived-props";

export type { CatalogRowDrift } from "@/components/panel/catalog-screen-derived-types";

export function useCatalogScreenDerived({ products, orders, query, filter, openQuestionCounts }: UseCatalogScreenDerivedProps) {
  const { skusInOrders, holds, rowDrift, driftText } = useCatalogScreenDerivedBase({ products, orders });

  const searched = useMemo(() => products.filter((product) => catalogProductMatchesQuery({ product, query, holds, rowDrift, openQuestionCounts })), [products, query, holds, rowDrift, openQuestionCounts]);

  const visible = useMemo(() => searched.filter((product) => matchesCatalogProduct(product, filter, rowDrift.has(product.sku), openQuestionCounts[product.sku] ?? 0)), [searched, filter, rowDrift, openQuestionCounts]);

  return { skusInOrders, holds, rowDrift, driftText, searched, visible };
}
