"use client";

import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";
import { type SizeKind } from "@/lib/catalog";
import { CartItemRowFooter } from "@/components/store/cart-item-row-footer";
import { CartItemRowInfo } from "@/components/store/cart-item-row-info";

export function CartItemRowBodyDetails({
  line,
  product,
  payableLine,
  unit,
  lineTotal,
  onRemove,
  onSetVariant,
  onSetQuantity,
}: {
  line: CartLine;
  product: PublicProduct | null;
  payableLine: boolean;
  unit: number | null;
  lineTotal: number | null;
  onRemove: (sku: string, variant: string) => void;
  onSetVariant: (sku: string, fromVariant: string, toVariant: string, sizeKind?: SizeKind) => void;
  onSetQuantity: (sku: string, variant: string, amount: number) => void;
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-3">
      <CartItemRowInfo
        line={line}
        product={product}
        payableLine={payableLine}
        unit={unit}
        onRemove={onRemove}
        onSetVariant={onSetVariant}
      />
      <CartItemRowFooter
        line={line}
        product={product}
        payableLine={payableLine}
        unit={unit}
        lineTotal={lineTotal}
        onSetQuantity={onSetQuantity}
      />
    </div>
  );
}
