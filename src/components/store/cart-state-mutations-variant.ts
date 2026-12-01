import type { Dispatch, SetStateAction } from "react";
import { isSizeKind, type SizeKind } from "@/lib/catalog";
import { sameLine, writeStoredLines, type CartLine } from "@/components/store/cart-state-storage";

export function applyCartSetVariant(
  setLines: Dispatch<SetStateAction<CartLine[]>>,
  sku: string,
  from: string,
  to: string,
  sizeKind?: SizeKind,
) {
  setLines((current) => {
    if (from === to) return current;
    const source = current.find((line) => sameLine(line, sku, from));
    if (!source) return current;
    const kind = isSizeKind(sizeKind) ? sizeKind : source.sizeKind;
    const target = current.find((line) => sameLine(line, sku, to));
    const next = !target
      ? current.map((line) =>
          sameLine(line, sku, from) ? { ...line, variant: to, ...(kind ? { sizeKind: kind } : {}) } : line,
        )
      : current
          .filter((line) => !sameLine(line, sku, from))
          .map((line) =>
            sameLine(line, sku, to)
              ? { ...line, quantity: Math.min(5, source.quantity + target.quantity), ...(kind ? { sizeKind: kind } : {}) }
              : line,
          );
    writeStoredLines(next);
    return next;
  });
}
