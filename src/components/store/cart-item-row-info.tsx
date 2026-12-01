"use client";

import type { PublicProduct } from "@/server/catalog-store";
import type { CartLine } from "@/components/store/cart-state";
import type { SizeKind } from "@/lib/catalog";
import { CartItemRowVariant } from "@/components/store/cart-item-row-variant";
import { CartItemRowInfoHold } from "@/components/store/cart-item-row-info-hold";
import { CartItemRowInfoTitle } from "@/components/store/cart-item-row-info-title";

export { cartItemPayable } from "@/components/store/cart-item-row-payable";

type Props = {
  line: CartLine; product: PublicProduct | null; payableLine: boolean; unit: number | null;
  onRemove: (sku: string, variant: string) => void;
  onSetVariant: (sku: string, fromVariant: string, toVariant: string, sizeKind?: SizeKind) => void;
};

export function CartItemRowInfo({ line, product, payableLine, unit, onRemove, onSetVariant }: Props) {
  return (
    <>
      <CartItemRowInfoTitle line={line} product={product} unit={unit} onRemove={onRemove} />
      {product ? <CartItemRowVariant line={line} product={product} onSetVariant={onSetVariant} /> : null}
      <CartItemRowInfoHold payableLine={payableLine} product={product} />
    </>
  );
}
