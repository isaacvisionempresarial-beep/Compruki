"use client";
import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";
import { CartItemRowInfoTitleHead } from "@/components/store/cart-item-row-info-title-head";
export function CartItemRowInfoTitle({ line, product, unit, onRemove }: { line: CartLine; product: PublicProduct | null; unit: number | null; onRemove: (sku: string, variant: string) => void; }) {
  return (
    <div className="flex items-start justify-between gap-2">
      <CartItemRowInfoTitleHead line={line} product={product} unit={unit} />
      <button type="button" title="Quitarla no registra pedido ni cobra." onClick={() => onRemove(line.sku, line.variant)}
        className="shrink-0 rounded-[8px] px-2 py-1 text-xs font-semibold text-muted hover:bg-subtle hover:text-danger">Quitar</button>
    </div>
  );
}
