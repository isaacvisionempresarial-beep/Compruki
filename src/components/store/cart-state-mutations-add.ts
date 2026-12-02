import { isSizeKind, type SizeKind } from "@/lib/catalog";
import { sameLine, type CartLine } from "@/components/store/cart-state-storage";

export function addCartLine(current: CartLine[], sku: string, quantity: number, variant: string, sizeKind?: SizeKind): CartLine[] {
  const found = current.find((line) => sameLine(line, sku, variant));
  const kind = isSizeKind(sizeKind) ? sizeKind : undefined;
  const grow = (line: CartLine) => ({ ...line, quantity: Math.min(5, line.quantity + quantity), ...(kind ? { sizeKind: kind } : {}) });
  return !found
    ? [...current, { sku, variant, quantity: Math.min(5, quantity), ...(kind ? { sizeKind: kind } : {}) }]
    : current.map((line) => (sameLine(line, sku, variant) ? grow(line) : line)); }
