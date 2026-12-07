"use client";

import { useCallback, type Dispatch, type SetStateAction } from "react";
import { CART_QTY_HARD_MAX } from "@/lib/catalog-stock";
import { sameLine, writeStoredLines, type CartLine } from "@/components/store/cart-state-storage";

export function useCartSetQuantityMutation(setLines: Dispatch<SetStateAction<CartLine[]>>) {
  return useCallback((sku: string, variant: string, quantity: number, maxQty = CART_QTY_HARD_MAX) => {
    const cap = Math.max(1, Math.min(CART_QTY_HARD_MAX, Math.floor(maxQty) || CART_QTY_HARD_MAX));
    setLines((current) => {
      const next =
        quantity < 1
          ? current.filter((line) => !sameLine(line, sku, variant))
          : current.map((line) =>
              sameLine(line, sku, variant) ? { ...line, quantity: Math.min(cap, quantity) } : line,
            );
      writeStoredLines(next);
      return next;
    });
  }, [setLines]);
}
