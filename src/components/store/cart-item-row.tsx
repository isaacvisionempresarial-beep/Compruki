"use client";

import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";
import { type SizeKind } from "@/lib/catalog";
import { CartItemRowBody } from "@/components/store/cart-item-row-body";

export function CartItemRow({
  line,
  product,
  index,
  onRemove,
  onSetVariant,
  onSetQuantity,
}: {
  line: CartLine;
  product: PublicProduct | null;
  index: number;
  onRemove: (sku: string, variant: string) => void;
  onSetVariant: (sku: string, fromVariant: string, toVariant: string, sizeKind?: SizeKind) => void;
  onSetQuantity: (sku: string, variant: string, amount: number) => void;
}) {
  return (
    <li
      className="store-rise elevate-1 overflow-hidden rounded-[18px] border border-line bg-card"
      style={{ animationDelay: `${Math.min(index, 6) * 45}ms` }}
    >
      <CartItemRowBody
        line={line}
        product={product}
        onRemove={onRemove}
        onSetVariant={onSetVariant}
        onSetQuantity={onSetQuantity}
      />
    </li>
  );
}
