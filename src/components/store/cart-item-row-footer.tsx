"use client";

import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";
import { CartQuantityControl } from "@/components/store/cart-quantity-control";
import { CartItemRowFooterTotal } from "@/components/store/cart-item-row-footer-total";
import { sizeChoiceLabel } from "@/lib/catalog";

export function CartItemRowFooter({ line, product, payableLine, unit, lineTotal, onSetQuantity }: {
  line: CartLine; product: PublicProduct | null; payableLine: boolean; unit: number | null; lineTotal: number | null; onSetQuantity: (sku: string, variant: string, amount: number) => void;
}) {
  return (
    <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-line/80 pt-2.5">
      {payableLine && product ? (
        <CartQuantityControl title={product.title} quantity={line.quantity} onQuantity={(amount) => onSetQuantity(line.sku, line.variant, amount)}
          variantLabel={line.variant ? sizeChoiceLabel(line.sizeKind ?? product.sizeKind ?? undefined, line.variant) : ""} />
      ) : <p className="text-sm text-muted">Cantidad —</p>}
      <CartItemRowFooterTotal quantity={line.quantity} unit={unit} lineTotal={lineTotal} />
    </div>
  );
}
