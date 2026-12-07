"use client";

import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";
import { CartItemRowFooterQuantity } from "@/components/store/cart-item-row-footer-quantity";
import { CartItemRowFooterTotal } from "@/components/store/cart-item-row-footer-total";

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
    <div className="flex flex-wrap items-end justify-between gap-3 border-t border-line/80 pt-2.5">
      <CartItemRowFooterQuantity
        line={line}
        product={product}
        payableLine={payableLine}
        onSetQuantity={onSetQuantity}
      />
      <CartItemRowFooterTotal quantity={line.quantity} unit={unit} lineTotal={lineTotal} />
    </div>
  );
}
