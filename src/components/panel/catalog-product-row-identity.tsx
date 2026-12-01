"use client";

import type { CatalogProduct } from "@/lib/catalog";
import { pendingSizeHoldPhrase } from "@/lib/store-order";
import { ProductMarks } from "@/components/panel/catalog-shared";
import { CatalogProductRowIdentityNav } from "@/components/panel/catalog-product-row-identity-nav";

export function CatalogProductRowIdentity({
  product,
  meta,
  hold,
  openQuestionCount,
  hasOrders,
  canManageCommerce,
}: {
  product: CatalogProduct;
  meta: string;
  hold: { orders: number; kind: "talla" | "tamano" } | null;
  openQuestionCount: number;
  hasOrders: boolean;
  canManageCommerce: boolean;
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="truncate text-sm font-bold tracking-tight">{product.title}</h2>
          <ProductMarks product={product} inline />
        </div>
        <p className="mt-0.5 truncate text-xs text-muted" title={meta}>
          {meta}
        </p>
        {hold ? (
          <p className="mt-1 truncate text-xs font-semibold text-warning">
            {pendingSizeHoldPhrase(hold.orders, hold.kind, "ficha")}
          </p>
        ) : null}
        {openQuestionCount > 0 ? (
          <p className="mt-1 truncate text-xs font-semibold text-warning">
            {openQuestionCount === 1 ? "1 pregunta abierta" : `${openQuestionCount} preguntas abiertas`}
          </p>
        ) : null}
      </div>

      <CatalogProductRowIdentityNav
        product={product}
        openQuestionCount={openQuestionCount}
        hasOrders={hasOrders}
        canManageCommerce={canManageCommerce}
      />
    </div>
  );
}
