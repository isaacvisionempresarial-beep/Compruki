"use client";
import { useCallback, type Dispatch, type SetStateAction } from "react";
import { sameLine, writeStoredLines, type CartLine } from "@/components/store/cart-state-storage";
import { useCartAddMutation, useCartSetQuantityMutation } from "@/components/store/cart-state-mutations-core";
import { useCartSetVariantMutation } from "@/components/store/cart-state-mutations-set-variant";
import type { CartApi } from "@/components/store/cart-state-api";
export type CartMutations = Omit<CartApi, "lines" | "ready" | "count">;
export function useCartMutations(setLines: Dispatch<SetStateAction<CartLine[]>>): CartMutations {
  const add = useCartAddMutation(setLines), setQuantity = useCartSetQuantityMutation(setLines);
  const setVariant = useCartSetVariantMutation(setLines);
  const remove = useCallback((sku: string, variant: string) => setLines((current) => { const next = current.filter((line) => !sameLine(line, sku, variant)); writeStoredLines(next); return next; }), [setLines]);
  const clear = useCallback(() => { writeStoredLines([]); setLines([]); }, [setLines]);
  return { add, setQuantity, setVariant, remove, clear };
}
