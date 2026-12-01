"use client";

import type { CatalogProduct } from "@/lib/catalog";
import { CatalogDriftSheet } from "@/components/panel/catalog-drift-sheet";
import { CatalogListFilterBar } from "@/components/panel/catalog-list-filter-bar";
import { CatalogListSectionBody } from "@/components/panel/catalog-list-section-body";
import type { CatalogFilterId } from "@/components/panel/catalog-screen-shared";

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
}: {
  products: CatalogProduct[];
  searched: CatalogProduct[];
  visible: CatalogProduct[];
  filter: CatalogFilterId;
  setFilter: (next: CatalogFilterId) => void;
  rowDrift: Map<
    string,
    {
      note: string;
      plan: string;
      preview: string;
      outside: string;
      numbers: string[];
      pending: string[];
      cancel: string[];
      incidence: string[];
      returned: string[];
    }
  >;
  openQuestionCounts: Record<string, number>;
  query: string;
  canManageCommerce: boolean;
  driftText: string;
  skusInOrders: Set<string>;
  holds: Map<string, { orders: number; kind: "talla" | "tamano" }>;
}) {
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
