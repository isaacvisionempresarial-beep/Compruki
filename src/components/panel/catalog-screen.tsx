"use client";

import { useState } from "react";
import { type CatalogProduct } from "@/lib/catalog";
import { type StoreOrder } from "@/lib/store-order";
import { usePanelQuery } from "@/components/panel/panel-shell";
import { CatalogListSection } from "@/components/panel/catalog-list-section";
import {
  CATALOG_FILTERS,
  type CatalogFilterId,
} from "@/components/panel/catalog-screen-shared";
import { useCatalogScreenDerived } from "@/components/panel/catalog-screen-derived";
import { CatalogScreenHeader } from "@/components/panel/catalog-screen-header";

export { ProductEditor, ProductDangerZone } from "@/components/panel/product-editor";

export function CatalogScreen({
  products,
  orders,
  canManageCommerce = false,
  openQuestionCounts = {},
  initialFilter = "todos",
}: {
  products: CatalogProduct[];
  orders: StoreOrder[];
  canManageCommerce?: boolean;
  openQuestionCounts?: Record<string, number>;
  initialFilter?: CatalogFilterId;
}) {
  const [filter, setFilter] = useState<CatalogFilterId>(() =>
    CATALOG_FILTERS.some((item) => item.id === initialFilter) ? initialFilter : "todos",
  );
  const query = usePanelQuery().trim().toLocaleLowerCase("es");
  const { skusInOrders, holds, rowDrift, driftText, searched, visible } = useCatalogScreenDerived({
    products,
    orders,
    query,
    filter,
    openQuestionCounts,
  });

  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <CatalogScreenHeader productCount={products.length} canManageCommerce={canManageCommerce} />

      <CatalogListSection
        products={products}
        searched={searched}
        visible={visible}
        filter={filter}
        setFilter={setFilter}
        rowDrift={rowDrift}
        openQuestionCounts={openQuestionCounts}
        query={query}
        canManageCommerce={canManageCommerce}
        driftText={driftText}
        skusInOrders={skusInOrders}
        holds={holds}
      />
    </div>
  );
}