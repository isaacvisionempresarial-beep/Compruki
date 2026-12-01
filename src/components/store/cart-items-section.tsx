"use client";

import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";
import { type SizeKind } from "@/lib/catalog";
import { CartItemsEmpty } from "@/components/store/cart-items-empty";
import { CartItemRow } from "@/components/store/cart-item-row";

export type CartRow = {
  line: CartLine;
  product: PublicProduct | null;
};

export function CartItemsSection({
  rows,
  onRemove,
  onSetVariant,
  onSetQuantity,
}: {
  rows: CartRow[];
  onRemove: (sku: string, variant: string) => void;
  onSetVariant: (sku: string, fromVariant: string, toVariant: string, sizeKind?: SizeKind) => void;
  onSetQuantity: (sku: string, variant: string, amount: number) => void;
}) {
  if (rows.length === 0) {
    return <CartItemsEmpty />;
  }

  return (
    <ul className="space-y-2.5">
      {rows.map(({ line, product }, index) => (
        <CartItemRow
          key={`${line.sku}:${line.variant}`}
          line={line}
          product={product}
          index={index}
          onRemove={onRemove}
          onSetVariant={onSetVariant}
          onSetQuantity={onSetQuantity}
        />
      ))}
    </ul>
  );
}