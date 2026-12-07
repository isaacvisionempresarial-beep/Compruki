"use client";

import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";
import { CartQuantityControl } from "@/components/store/cart-quantity-control";
import { sizeChoiceLabel } from "@/lib/catalog";
import { CART_QTY_HARD_MAX } from "@/lib/catalog-stock";

export function CartItemRowFooterQuantity({
  line,
  product,
  payableLine,
  onSetQuantity,
}: {
  line: CartLine;
  product: PublicProduct | null;
  payableLine: boolean;
  onSetQuantity: (sku: string, variant: string, amount: number, maxQty?: number) => void;
}) {
  if (!payableLine || !product) return <p className="text-sm text-muted">Cantidad —</p>;
  const maxQty = Math.max(
    1,
    Math.min(CART_QTY_HARD_MAX, Math.floor(product.maxOrderQty) || CART_QTY_HARD_MAX),
  );
  return (
    <CartQuantityControl
      title={product.title}
      quantity={line.quantity}
      maxQty={maxQty}
      onQuantity={(amount) => onSetQuantity(line.sku, line.variant, amount, maxQty)}
      variantLabel={
        line.variant ? sizeChoiceLabel(line.sizeKind ?? product.sizeKind ?? undefined, line.variant) : ""
      }
    />
  );
}
