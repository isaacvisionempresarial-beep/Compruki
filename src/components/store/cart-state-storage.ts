import { isSizeKind, type SizeKind } from "@/lib/catalog";

const storageKey = "store_cart";

export type CartLine = { sku: string; quantity: number; variant: string; sizeKind?: SizeKind };

export function sameLine(line: CartLine, sku: string, variant: string) {
  return line.sku === sku && line.variant === variant;
}

export function readStoredLines(): CartLine[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey) ?? "[]") as CartLine[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((line) => typeof line.sku === "string" && Number.isInteger(line.quantity) && line.quantity > 0)
      .map((line) => ({
        sku: line.sku,
        quantity: line.quantity,
        variant: typeof line.variant === "string" ? line.variant : "",
        ...(isSizeKind(line.sizeKind) ? { sizeKind: line.sizeKind } : {}),
      }));
  } catch {
    return [];
  }
}

export function writeStoredLines(lines: CartLine[]) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(lines));
  } catch {
    /* modo privado / storage lleno: el carrito sigue en memoria */
  }
}