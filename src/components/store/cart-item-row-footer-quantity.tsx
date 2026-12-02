"use client";

import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";
import { CartQuantityControl } from "@/components/store/cart-quantity-control";
import { sizeChoiceLabel } from "@/lib/catalog";

export function CartItemRowFooterQuantity({ line, product, payableLine, onSetQuantity }: { line: CartLine; product: PublicProduct | null; payableLine: boolean; onSetQuantity: (sku: string, variant: string, amount: number) => void }) {
  if (!payableLine || !product) return <p className="text-sm text-muted">Cantidad —</p>;
  return (
    <CartQuantityControl title={product.title} quantity={line.quantity} onQuantity={(amount) => onSetQuantity(line.sku, line.variant, amount)}
      variantLabel={line.variant ? sizeChoiceLabel(line.sizeKind ?? product.sizeKind ?? undefined, line.variant) : ""} />
  );
}
