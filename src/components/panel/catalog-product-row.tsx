"use client";

import { CatalogProductRowBody } from "@/components/panel/catalog-product-row-body";
import { CatalogProductRowFigure } from "@/components/panel/catalog-product-row-figure";
import { catalogProductRowMeta } from "@/components/panel/catalog-product-row-derived";
import type { CatalogProductRowProps } from "@/components/panel/catalog-product-row-props";

export function CatalogProductRow({ product, hasOrders, hold, drift, openQuestionCount, canManageCommerce }: CatalogProductRowProps) {
  const meta = catalogProductRowMeta(product);
  return (
    <li className="px-3 py-2">
      <div className="flex items-start gap-3">
        <CatalogProductRowFigure product={product} />
        <CatalogProductRowBody product={product} meta={meta} hold={hold} drift={drift} openQuestionCount={openQuestionCount} hasOrders={hasOrders} canManageCommerce={canManageCommerce} />
      </div>
    </li>
  );
}
