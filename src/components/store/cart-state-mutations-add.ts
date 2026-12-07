import { isSizeKind, type SizeKind } from "@/lib/catalog";
import { CART_QTY_HARD_MAX } from "@/lib/catalog-stock";
import { sameLine, type CartLine } from "@/components/store/cart-state-storage";

export function addCartLine(
  current: CartLine[],
  sku: string,
  quantity: number,
  variant: string,
  sizeKind?: SizeKind,
  maxQty = CART_QTY_HARD_MAX,
): CartLine[] {
  const cap = Math.max(1, Math.min(CART_QTY_HARD_MAX, Math.floor(maxQty) || CART_QTY_HARD_MAX));
  const found = current.find((line) => sameLine(line, sku, variant));
  const kind = isSizeKind(sizeKind) ? sizeKind : undefined;
  const grow = (line: CartLine) => ({
    ...line,
    quantity: Math.min(cap, line.quantity + quantity),
    ...(kind ? { sizeKind: kind } : {}),
  });
  return !found
    ? [...current, { sku, variant, quantity: Math.min(cap, quantity), ...(kind ? { sizeKind: kind } : {}) }]
    : current.map((line) => (sameLine(line, sku, variant) ? grow(line) : line));
}
