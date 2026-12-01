"use client";

import Link from "next/link";
import type { CatalogProduct } from "@/lib/catalog";
import { CatalogDriftSheet } from "@/components/panel/catalog-drift-sheet";
import { CatalogListFilterBar } from "@/components/panel/catalog-list-filter-bar";
import { CatalogProductRow } from "@/components/panel/catalog-product-row";
import { catalogEmptyMessage, type CatalogFilterId } from "@/components/panel/catalog-screen-shared";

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

      {visible.length === 0 ? (
        <div className="elevate-1 mt-2 rounded-[12px] border border-line bg-card px-3 py-2">
          <p className="text-sm text-muted">
            {catalogEmptyMessage(products.length, searched.length, filter, query, canManageCommerce)}
          </p>
          {products.length === 0 && canManageCommerce ? (
            <Link
              href="/panel/catalogo/nuevo"
              className="mt-2 inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
            >
              Nuevo producto
            </Link>
          ) : null}
        </div>
      ) : (
        <ul className="elevate-1 mt-2 divide-y divide-line overflow-hidden rounded-[12px] border border-line bg-card">
          {visible.map((product) => (
            <CatalogProductRow
              key={product.id}
              product={product}
              hasOrders={skusInOrders.has(product.sku)}
              hold={holds.get(product.sku) ?? null}
              drift={rowDrift.get(product.sku) ?? null}
              openQuestionCount={openQuestionCounts[product.sku] ?? 0}
              canManageCommerce={canManageCommerce}
            />
          ))}
        </ul>
      )}
    </>
  );
}