"use client";

import type { CatalogProduct } from "@/lib/catalog";
import { CatalogProductRowDrift } from "@/components/panel/catalog-product-row-drift";
import { CatalogProductRowEconomics } from "@/components/panel/catalog-product-row-economics";
import { CatalogProductRowFigure } from "@/components/panel/catalog-product-row-figure";
import { CatalogProductRowIdentity } from "@/components/panel/catalog-product-row-identity";

export function CatalogProductRow({
  product,
  hasOrders,
  hold,
  drift,
  openQuestionCount,
  canManageCommerce,
}: {
  product: CatalogProduct;
  hasOrders: boolean;
  hold: { orders: number; kind: "talla" | "tamano" } | null;
  drift: {
    note: string;
    plan: string;
    preview: string;
    outside: string;
    numbers: string[];
    pending: string[];
    cancel: string[];
    incidence: string[];
    returned: string[];
  } | null;
  openQuestionCount: number;
  canManageCommerce: boolean;
}) {
  const sizeCount = product.variants.length;
  const sizeWord =
    product.sizeKind === "tamano"
      ? sizeCount === 1
        ? "tamaño"
        : "tamaños"
      : sizeCount === 1
        ? "talla"
        : "tallas";
  const meta = [
    `SKU ${product.sku}`,
    product.category || "",
    sizeCount > 0 ? `${sizeCount} ${sizeWord}` : "",
  ]
    .filter(Boolean)
    .join(" · ");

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