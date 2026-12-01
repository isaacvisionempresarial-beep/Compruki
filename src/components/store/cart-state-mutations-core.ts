"use client";

import { useCallback, type Dispatch, type SetStateAction } from "react";
import { isSizeKind, type SizeKind } from "@/lib/catalog";
import { sameLine, writeStoredLines, type CartLine } from "@/components/store/cart-state-storage";

export function useCartAddMutation(setLines: Dispatch<SetStateAction<CartLine[]>>) {
  return useCallback((sku: string, quantity = 1, variant = "", sizeKind?: SizeKind) => {
    setLines((current) => {
      const found = current.find((line) => sameLine(line, sku, variant));
      const kind = isSizeKind(sizeKind) ? sizeKind : undefined;
      const next = !found
        ? [...current, { sku, variant, quantity: Math.min(5, quantity), ...(kind ? { sizeKind: kind } : {}) }]
        : current.map((line) =>
            sameLine(line, sku, variant)
              ? { ...line, quantity: Math.min(5, line.quantity + quantity), ...(kind ? { sizeKind: kind } : {}) }
              : line,
          );
      writeStoredLines(next);
      return next;
    });
  }, [setLines]);
}

export function useCartSetQuantityMutation(setLines: Dispatch<SetStateAction<CartLine[]>>) {
  return useCallback((sku: string, variant: string, quantity: number) => {
    setLines((current) => {
      const next =
        quantity < 1
          ? current.filter((line) => !sameLine(line, sku, variant))
          : current.map((line) => (sameLine(line, sku, variant) ? { ...line, quantity: Math.min(5, quantity) } : line));
      writeStoredLines(next);
      return next;
    });
  }, [setLines]);
}
