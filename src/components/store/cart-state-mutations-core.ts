"use client";

import { useCallback, type Dispatch, type SetStateAction } from "react";
import type { SizeKind } from "@/lib/catalog";
import { writeStoredLines, type CartLine } from "@/components/store/cart-state-storage";
import { addCartLine } from "@/components/store/cart-state-mutations-add";

export function useCartAddMutation(setLines: Dispatch<SetStateAction<CartLine[]>>) {
  return useCallback((sku: string, quantity = 1, variant = "", sizeKind?: SizeKind) => {
    setLines((current) => { const next = addCartLine(current, sku, quantity, variant, sizeKind); writeStoredLines(next); return next; });
  }, [setLines]);
}

export { useCartSetQuantityMutation } from "@/components/store/cart-state-mutations-quantity";
