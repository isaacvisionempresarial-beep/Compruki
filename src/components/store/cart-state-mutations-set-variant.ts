"use client";

import { useCallback, type Dispatch, type SetStateAction } from "react";
import type { SizeKind } from "@/lib/catalog";
import { CART_QTY_HARD_MAX } from "@/lib/catalog-stock";
import type { CartLine } from "@/components/store/cart-state-storage";
import { applyCartSetVariant } from "@/components/store/cart-state-mutations-variant";

export function useCartSetVariantMutation(setLines: Dispatch<SetStateAction<CartLine[]>>) {
  return useCallback(
    (sku: string, from: string, to: string, sizeKind?: SizeKind, maxQty = CART_QTY_HARD_MAX) =>
      applyCartSetVariant(setLines, sku, from, to, sizeKind, maxQty),
    [setLines],
  );
}
