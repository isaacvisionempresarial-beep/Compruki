"use client";

import { CatalogProductRowFigureEmpty } from "@/components/panel/catalog-product-row-figure-empty";
import type { CatalogProduct } from "@/lib/catalog";

export function CatalogProductRowFigure({ product }: { product: CatalogProduct }) {
  const cover = product.assets.find((asset) => asset.kind === "image");

  return (
    <div className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-[10px] border border-line bg-subtle">
      {cover || product.image ? (
        // eslint-disable-next-line @next/next/no-img-element -- Miniatura local del panel; next/image no aporta en esta fila densa.
        <img src={cover ? `/panel/imagen/${product.sku}?m=${cover.id}` : `/panel/imagen/${product.sku}`} alt="" className="h-full w-full object-contain" />
      ) : <CatalogProductRowFigureEmpty />}
    </div>
  );
}