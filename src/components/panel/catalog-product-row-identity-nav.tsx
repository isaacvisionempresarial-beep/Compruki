"use client";

import Link from "next/link";
import type { CatalogProduct } from "@/lib/catalog";
import { campaignPath } from "@/lib/campaign";
import { CatalogRowLifecycle } from "@/components/panel/catalog-product-row-lifecycle";

const navBtn = "inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-canvas";

export function CatalogProductRowIdentityNav({ product, openQuestionCount, hasOrders, canManageCommerce }: {
  product: CatalogProduct; openQuestionCount: number; hasOrders: boolean; canManageCommerce: boolean;
}) {
  return (
    <nav aria-label="Línea" className="flex shrink-0 flex-wrap items-center gap-1.5">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Línea</span>
      {product.published ? (
        <a href={campaignPath(product.sku)} target="_blank" rel="noreferrer" className={navBtn}>Visitar</a>
      ) : null}
      <Link href={`/panel/catalogo/${product.sku}${openQuestionCount > 0 ? "#preguntas-abiertas" : ""}`} className={navBtn}>
        {canManageCommerce ? "Editar" : "Editar textos"}
      </Link>
      <CatalogRowLifecycle product={product} hasOrders={hasOrders} canManageCommerce={canManageCommerce} />
    </nav>
  );
}
