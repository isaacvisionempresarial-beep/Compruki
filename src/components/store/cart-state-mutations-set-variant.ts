"use client"; import { useCallback, type Dispatch, type SetStateAction } from "react"; import type { SizeKind } from "@/lib/catalog"; import type { CartLine } from "@/components/store/cart-state-storage";
import { applyCartSetVariant } from "@/components/store/cart-state-mutations-variant"; export function useCartSetVariantMutation(setLines: Dispatch<SetStateAction<CartLine[]>>) {
  return useCallback((sku: string, from: string, to: string, sizeKind?: SizeKind) => applyCartSetVariant(setLines, sku, from, to, sizeKind), [setLines]); }
