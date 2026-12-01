"use client";

import Link from "next/link";
import type { CatalogProduct } from "@/lib/catalog";
import { catalogEmptyMessage, type CatalogFilterId } from "@/components/panel/catalog-screen-shared";

export function CatalogListSectionBodyEmpty({
  products,
  searched,
  filter,
  query,
  canManageCommerce,
}: {
  products: CatalogProduct[];
  searched: CatalogProduct[];
  filter: CatalogFilterId;
  query: string;
  canManageCommerce: boolean;
}) {
  return (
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
  );
}
