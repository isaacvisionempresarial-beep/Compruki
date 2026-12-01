"use client";

import { usePanelQuery } from "@/components/panel/panel-shell";
import { CatalogListSection } from "@/components/panel/catalog-list-section";
import { useCatalogScreenFilter } from "@/components/panel/use-catalog-screen-filter";
import { useCatalogScreenDerived } from "@/components/panel/catalog-screen-derived";
import { CatalogScreenHeader } from "@/components/panel/catalog-screen-header";
import type { CatalogScreenProps } from "@/components/panel/catalog-screen-props";

export { ProductEditor, ProductDangerZone } from "@/components/panel/product-editor";

export function CatalogScreen({
  products,
  orders,
  canManageCommerce = false,
  openQuestionCounts = {},
  initialFilter = "todos",
}: CatalogScreenProps) {
  const [filter, setFilter] = useCatalogScreenFilter(initialFilter);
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