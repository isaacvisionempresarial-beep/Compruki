import { CART_QTY_HARD_MAX } from "@/lib/catalog-stock";

export function parseQuantityInput(raw: string, maxQty = CART_QTY_HARD_MAX): number {
  const cap = Math.max(1, Math.min(CART_QTY_HARD_MAX, Math.floor(maxQty) || CART_QTY_HARD_MAX));
  const digits = raw.replace(/\D/g, "");
  if (!digits) return 1;
  return Math.min(cap, Math.max(1, Number(digits.slice(-1)) || 1));
}
