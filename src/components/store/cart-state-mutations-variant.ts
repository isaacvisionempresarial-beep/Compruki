import type { Dispatch, SetStateAction } from "react";
import type { SizeKind } from "@/lib/catalog";
import { CART_QTY_HARD_MAX } from "@/lib/catalog-stock";
import { writeStoredLines, type CartLine } from "@/components/store/cart-state-storage";
import { cartLinesWithVariant } from "@/components/store/cart-state-variant-lines";

export function applyCartSetVariant(
  setLines: Dispatch<SetStateAction<CartLine[]>>,
  sku: string,
  from: string,
  to: string,
  sizeKind?: SizeKind,
  maxQty = CART_QTY_HARD_MAX,
) {
  setLines((current) => {
    const next = cartLinesWithVariant(current, sku, from, to, sizeKind, maxQty);
    if (!next) return current;
    writeStoredLines(next);
    return next;
  });
}
