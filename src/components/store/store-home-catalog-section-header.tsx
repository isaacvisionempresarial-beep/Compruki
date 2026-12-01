"use client";

import type { PublicProduct } from "@/server/catalog-store";

export function StoreHomeCatalogSectionHeader({
  products,
  visible,
}: {
  products: PublicProduct[];
  visible: PublicProduct[];
}) {
  return (
    <div className="mb-2 flex flex-wrap items-end justify-between gap-2 px-0.5">
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Catálogo</p>
        <h2 id="catalogo-publicado" className="mt-0.5 scroll-mt-24 text-base font-bold">
          Productos
        </h2>
        <p className="mt-0.5 max-w-xl text-[11px] leading-4 text-muted">
          Solo lo publicado. Ver una ficha no crea pedido ni cambia el precio.
        </p>
      </div>
      <p className="text-sm font-semibold text-muted tabular-nums">
        {visible.length} de {products.length}
      </p>
    </div>
  );
}
