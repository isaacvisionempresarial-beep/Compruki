import { isSizeKind, type SizeKind } from "@/lib/catalog";
import { sameLine, type CartLine } from "@/components/store/cart-state-storage";
export function cartLinesWithVariant(current: CartLine[], sku: string, from: string, to: string, sizeKind?: SizeKind): CartLine[] | null {
  if (from === to) return null;
  const source = current.find((line) => sameLine(line, sku, from));
  if (!source) return null;
  const kind = isSizeKind(sizeKind) ? sizeKind : source.sizeKind, extra = kind ? { sizeKind: kind } : {};
  const target = current.find((line) => sameLine(line, sku, to));
  return !target
    ? current.map((line) => (sameLine(line, sku, from) ? { ...line, variant: to, ...extra } : line))
    : current.filter((line) => !sameLine(line, sku, from))
        .map((line) => (sameLine(line, sku, to) ? { ...line, quantity: Math.min(5, source.quantity + target.quantity), ...extra } : line));
}
