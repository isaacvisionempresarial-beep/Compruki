import { parseStoredLines, type CartLine } from "@/components/store/cart-state-storage-parse";
export type { CartLine } from "@/components/store/cart-state-storage-parse";
const storageKey = "store_cart";
export function sameLine(line: CartLine, sku: string, variant: string) { return line.sku === sku && line.variant === variant; }
export function readStoredLines(): CartLine[] {
  try { return parseStoredLines(JSON.parse(localStorage.getItem(storageKey) ?? "[]") as CartLine[]); } catch { return []; }
}
export function writeStoredLines(lines: CartLine[]) {
  try { localStorage.setItem(storageKey, JSON.stringify(lines)); } catch { /* modo privado / storage lleno: el carrito sigue en memoria */ }
}
