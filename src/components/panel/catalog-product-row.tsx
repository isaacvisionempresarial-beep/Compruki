"use client";

import { CatalogProductRowDrift } from "@/components/panel/catalog-product-row-drift";
import { CatalogProductRowEconomics } from "@/components/panel/catalog-product-row-economics";
import { CatalogProductRowFigure } from "@/components/panel/catalog-product-row-figure";
import { CatalogProductRowIdentity } from "@/components/panel/catalog-product-row-identity";
import { catalogProductRowMeta } from "@/components/panel/catalog-product-row-derived";
import type { CatalogProductRowProps } from "@/components/panel/catalog-product-row-props";

export function CatalogProductRow({
  product,
  hasOrders,
  hold,
  drift,
  openQuestionCount,
  canManageCommerce,
}: CatalogProductRowProps) {
  const meta = catalogProductRowMeta(product);

  return (
    <li className="px-3 py-2">
      <div className="flex items-start gap-3">
        <CatalogProductRowFigure product={product} />
        <div className="min-w-0 flex-1">
          <CatalogProductRowIdentity
            product={product}
            meta={meta}
            hold={hold}
            openQuestionCount={openQuestionCount}
            hasOrders={hasOrders}
            canManageCommerce={canManageCommerce}
          />
          <CatalogProductRowEconomics product={product} />
          {drift ? <CatalogProductRowDrift drift={drift} /> : null}
        </div>
      </div>
    </li>
  );
}