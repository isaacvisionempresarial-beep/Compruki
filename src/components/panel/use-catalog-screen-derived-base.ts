"use client";

import { useMemo } from "react";
import { catalogDriftText, pendingSizeHolds } from "@/lib/store-order";
import { buildCatalogRowDrift } from "@/components/panel/catalog-screen-derived-row-drift";
import { skusFromOrders } from "@/components/panel/catalog-screen-derived-search";
import type { UseCatalogScreenDerivedProps } from "@/components/panel/catalog-screen-derived-props";

export function useCatalogScreenDerivedBase({ products, orders }: Pick<UseCatalogScreenDerivedProps, "products" | "orders">) {
  const skusInOrders = useMemo(() => skusFromOrders(orders), [orders]);
  const holds = useMemo(() => pendingSizeHolds(orders, products.map((product) => ({ sku: product.sku, variants: product.variants, sizeKind: product.sizeKind ?? null }))), [orders, products]);
  const rowDrift = useMemo(() => buildCatalogRowDrift(orders, products), [orders, products]);
  const driftText = useMemo(() => catalogDriftText(products, orders), [orders, products]);
  return { skusInOrders, holds, rowDrift, driftText };
}
