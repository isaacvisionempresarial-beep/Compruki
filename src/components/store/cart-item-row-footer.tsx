"use client";

import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";
import { CartQuantityControl } from "@/components/store/cart-quantity-control";
import { sizeChoiceLabel } from "@/lib/catalog";
import { formatCop } from "@/lib/format";

export function CartItemRowFooter({
  line,
  product,
  payableLine,
  unit,
  lineTotal,
  onSetQuantity,
}: {
  line: CartLine;
  product: PublicProduct | null;
  payableLine: boolean;
  unit: number | null;
  lineTotal: number | null;
  onSetQuantity: (sku: string, variant: string, amount: number) => void;
}) {
  return (
    <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-line/80 pt-2.5">
      {payableLine && product ? (
        <CartQuantityControl
          title={product.title}
          variantLabel={
            line.variant ? sizeChoiceLabel(line.sizeKind ?? product.sizeKind ?? undefined, line.variant) : ""
          }
          quantity={line.quantity}
          onQuantity={(amount) => onSetQuantity(line.sku, line.variant, amount)}
        />
      ) : (
        <p className="text-sm text-muted">Cantidad —</p>
      )}
      <p className="text-right">
        <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">A pagar por este</span>
        <span className="store-display text-lg font-extrabold tabular-nums">
          {lineTotal === null ? "—" : formatCop(lineTotal)}
        </span>
        {unit !== null && line.quantity > 1 ? (
          <span className="mt-0.5 block text-[11px] text-muted">
            {line.quantity} × {formatCop(unit)}
          </span>
        ) : null}
      </p>
    </div>
  );
}
