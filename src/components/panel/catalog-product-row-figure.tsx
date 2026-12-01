"use client";

import type { CatalogProduct } from "@/lib/catalog";

export function CatalogProductRowFigure({ product }: { product: CatalogProduct }) {
  const cover = product.assets.find((asset) => asset.kind === "image");

  return (
    <div className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-[10px] border border-line bg-subtle">
      {cover || product.image ? (
        // Miniatura local del panel; next/image no aporta en esta fila densa.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={cover ? `/panel/imagen/${product.sku}?m=${cover.id}` : `/panel/imagen/${product.sku}`}
          alt=""
          className="h-full w-full object-contain"
        />
      ) : (
        <span className="px-1 text-center" title="El precio de la ficha no cambia.">
          <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</span>
          <span className="mt-0.5 block text-[10px] font-semibold text-muted">Sin foto</span>
        </span>
      )}
    </div>
  );
}