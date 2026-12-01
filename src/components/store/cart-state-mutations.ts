"use client";

import { useCallback, type Dispatch, type SetStateAction } from "react";
import type { SizeKind } from "@/lib/catalog";
import { sameLine, writeStoredLines, type CartLine } from "@/components/store/cart-state-storage";
import { applyCartSetVariant } from "@/components/store/cart-state-mutations-variant";
import {
  useCartAddMutation,
  useCartSetQuantityMutation,
} from "@/components/store/cart-state-mutations-core";

export type CartMutations = {
  add: (sku: string, quantity?: number, variant?: string, sizeKind?: SizeKind) => void;
  setQuantity: (sku: string, variant: string, quantity: number) => void;
  setVariant: (sku: string, from: string, to: string, sizeKind?: SizeKind) => void;
  remove: (sku: string, variant: string) => void;
  clear: () => void;
};

export function useCartMutations(setLines: Dispatch<SetStateAction<CartLine[]>>): CartMutations {
  const add = useCartAddMutation(setLines);
  const setQuantity = useCartSetQuantityMutation(setLines);
  const setVariant = useCallback(
    (sku: string, from: string, to: string, sizeKind?: SizeKind) => {
      applyCartSetVariant(setLines, sku, from, to, sizeKind);
    },
    [setLines],
  );
  const remove = useCallback((sku: string, variant: string) => {
    setLines((current) => {
      const next = current.filter((line) => !sameLine(line, sku, variant));
      writeStoredLines(next);
      return next;
    });
  }, [setLines]);
  const clear = useCallback(() => {
    writeStoredLines([]);
    setLines([]);
  }, [setLines]);

  return { add, setQuantity, setVariant, remove, clear };
}
