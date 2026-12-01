"use client";

import Link from "next/link";
import type { CatalogProduct } from "@/lib/catalog";
import { campaignPath } from "@/lib/campaign";
import { pendingSizeHoldPhrase } from "@/lib/store-order";
import { ProductMarks } from "@/components/panel/catalog-shared";
import { CatalogRowLifecycle } from "@/components/panel/catalog-product-row-lifecycle";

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

      <nav aria-label="Línea" className="flex shrink-0 flex-wrap items-center gap-1.5">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Línea</span>
        {product.published ? (
          <a
            href={campaignPath(product.sku)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-canvas"
          >
            Visitar
          </a>
        ) : null}
        <Link
          href={
            openQuestionCount > 0
              ? `/panel/catalogo/${product.sku}#preguntas-abiertas`
              : `/panel/catalogo/${product.sku}`
          }
          title={
            openQuestionCount > 0
              ? ""
              : ""
          }
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-canvas"
        >
          {canManageCommerce ? "Editar" : "Editar textos"}
        </Link>
        <CatalogRowLifecycle product={product} hasOrders={hasOrders} canManageCommerce={canManageCommerce} />
      </nav>
    </div>
  );
}