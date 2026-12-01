"use client";

import { CatalogDriftSheet } from "@/components/panel/catalog-drift-sheet";
import { CatalogListFilterBar } from "@/components/panel/catalog-list-filter-bar";
import { CatalogListSectionBody } from "@/components/panel/catalog-list-section-body";
import type { CatalogListSectionProps } from "@/components/panel/catalog-list-section-props";

export function CatalogListSection({
  products,
  searched,
  visible,
  filter,
  setFilter,
  rowDrift,
  openQuestionCounts,
  query,
  canManageCommerce,
  driftText,
  skusInOrders,
  holds,
}: CatalogListSectionProps) {
  return (
    <>
      <CatalogListFilterBar
        searched={searched}
        filter={filter}
        setFilter={setFilter}
        rowDrift={rowDrift}
        openQuestionCounts={openQuestionCounts}
      />

      {rowDrift.size > 0 ? (
        <p className="mt-2 text-[11px] leading-4 text-warning">
          Hay fichas con precio o costo distinto al de algunos pedidos.
        </p>
      ) : null}
      <CatalogDriftSheet text={driftText} />

      <CatalogListSectionBody
        products={products}
        searched={searched}
        visible={visible}
        filter={filter}
        query={query}
        canManageCommerce={canManageCommerce}
        skusInOrders={skusInOrders}
        holds={holds}
        rowDrift={rowDrift}
        openQuestionCounts={openQuestionCounts}
      />
    </>
  );
}
