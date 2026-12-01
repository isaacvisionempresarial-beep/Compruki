"use client";

import type { CatalogProduct } from "@/lib/catalog";
import { productMargin } from "@/lib/catalog";
import { formatCop } from "@/lib/format";
import { cx } from "@/lib/cx";

export function CatalogProductRowEconomics({ product }: { product: CatalogProduct }) {
  const margin = productMargin(product);

  return (
    <>
      <p className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs tabular-nums">
        <span>
          <span className="text-muted">Precio de la ficha </span>
          <span className="font-semibold">{formatCop(product.price)}</span>
        </span>
        <span className="text-muted">
          Costo <span className="tabular-nums">{formatCop(product.cost)}</span>
        </span>
        <span>
          <span className="text-muted">Margen estimado </span>
          <span className={cx("font-bold", margin < 0 ? "text-warning" : "text-accent-strong")}>
            {formatCop(margin)}
          </span>
        </span>
      </p>
      <p className="mt-1 text-xs leading-5 text-muted">El precio y el margen son de la ficha. No son dinero cobrado.</p>
    </>
  );
}