"use client";

import { CatalogProductRow } from "@/components/panel/catalog-product-row";
import { CatalogListSectionBodyEmpty } from "@/components/panel/catalog-list-section-body-empty";
import type { CatalogListSectionBodyProps } from "@/components/panel/catalog-list-section-body-props";

export function CatalogListSectionBody({
  products,
  searched,
  visible,
  filter,
  query,
  canManageCommerce,
  skusInOrders,
  holds,
  rowDrift,
  openQuestionCounts,
}: CatalogListSectionBodyProps) {
  if (visible.length === 0) {
    return (
      <CatalogListSectionBodyEmpty
        products={products}
        searched={searched}
        filter={filter}
        query={query}
        canManageCommerce={canManageCommerce}
      />
    );
  }

  return (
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
  );
}
