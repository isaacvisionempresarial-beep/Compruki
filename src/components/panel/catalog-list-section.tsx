"use client";

import Link from "next/link";
import type { CatalogProduct } from "@/lib/catalog";
import { cx } from "@/lib/cx";
import { CatalogDriftSheet } from "@/components/panel/catalog-drift-sheet";
import { CatalogProductRow } from "@/components/panel/catalog-product-row";
import {
  CATALOG_FILTERS,
  catalogEmptyMessage,
  matchesCatalogProduct,
  type CatalogFilterId,
} from "@/components/panel/catalog-screen-shared";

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
      <div className="elevate-1 mt-3 rounded-[12px] border border-line bg-card px-3 py-2.5">
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Filtrar productos">
          {CATALOG_FILTERS.map((item) => {
            const count = searched.filter((product) =>
              matchesCatalogProduct(
                product,
                item.id,
                rowDrift.has(product.sku),
                openQuestionCounts[product.sku] ?? 0,
              ),
            ).length;
            const selectedFilter = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={selectedFilter}
                className={cx(
                  "min-h-8 rounded-[8px] px-2.5 text-[12px] font-semibold",
                  selectedFilter ? "bg-primary text-on-dark" : "border border-line bg-canvas text-muted",
                )}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
                <span className="ml-1 tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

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