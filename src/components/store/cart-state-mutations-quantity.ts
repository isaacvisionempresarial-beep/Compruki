"use client";

import { useCallback, type Dispatch, type SetStateAction } from "react";
import { sameLine, writeStoredLines, type CartLine } from "@/components/store/cart-state-storage";

export function useCartSetQuantityMutation(setLines: Dispatch<SetStateAction<CartLine[]>>) {
  return useCallback((sku: string, variant: string, quantity: number) => {
    setLines((current) => {
      const next = quantity < 1
        ? current.filter((line) => !sameLine(line, sku, variant))
        : current.map((line) => (sameLine(line, sku, variant) ? { ...line, quantity: Math.min(5, quantity) } : line));
      writeStoredLines(next);
      return next;
    });
  }, [setLines]);
}
