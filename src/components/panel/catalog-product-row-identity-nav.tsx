"use client";

import Link from "next/link";
import type { CatalogProduct } from "@/lib/catalog";
import { campaignPath } from "@/lib/campaign";
import { CatalogRowLifecycle } from "@/components/panel/catalog-product-row-lifecycle";

export function CatalogProductRowIdentityNav({
  product,
  openQuestionCount,
  hasOrders,
  canManageCommerce,
}: {
  product: CatalogProduct;
  openQuestionCount: number;
  hasOrders: boolean;
  canManageCommerce: boolean;
}) {
  return (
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
        className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-canvas"
      >
        {canManageCommerce ? "Editar" : "Editar textos"}
      </Link>
      <CatalogRowLifecycle product={product} hasOrders={hasOrders} canManageCommerce={canManageCommerce} />
    </nav>
  );
}
