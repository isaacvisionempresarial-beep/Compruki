"use client";

import { useCallback, type Dispatch, type SetStateAction } from "react";
import { isSizeKind, type SizeKind } from "@/lib/catalog";
import { sameLine, writeStoredLines, type CartLine } from "@/components/store/cart-state-storage";

export type CartMutations = {
  add: (sku: string, quantity?: number, variant?: string, sizeKind?: SizeKind) => void;
  setQuantity: (sku: string, variant: string, quantity: number) => void;
  setVariant: (sku: string, from: string, to: string, sizeKind?: SizeKind) => void;
  remove: (sku: string, variant: string) => void;
  clear: () => void;
};

export function useCartMutations(setLines: Dispatch<SetStateAction<CartLine[]>>): CartMutations {
  const add = useCallback((sku: string, quantity = 1, variant = "", sizeKind?: SizeKind) => {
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

  const setQuantity = useCallback((sku: string, variant: string, quantity: number) => {
    setLines((current) => {
      const next =
        quantity < 1
          ? current.filter((line) => !sameLine(line, sku, variant))
          : current.map((line) => (sameLine(line, sku, variant) ? { ...line, quantity: Math.min(5, quantity) } : line));
      writeStoredLines(next);
      return next;
    });
  }, [setLines]);

  const setVariant = useCallback((sku: string, from: string, to: string, sizeKind?: SizeKind) => {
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
  }, [setLines]);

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