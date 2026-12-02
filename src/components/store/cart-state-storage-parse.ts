import { isSizeKind, type SizeKind } from "@/lib/catalog";
export type CartLine = { sku: string; quantity: number; variant: string; sizeKind?: SizeKind };
export function parseStoredLines(parsed: CartLine[]): CartLine[] {
  if (!Array.isArray(parsed)) return [];
  return parsed
    .filter((line) => typeof line.sku === "string" && Number.isInteger(line.quantity) && line.quantity > 0)
    .map((line) => ({
      sku: line.sku, quantity: line.quantity, variant: typeof line.variant === "string" ? line.variant : "", ...(isSizeKind(line.sizeKind) ? { sizeKind: line.sizeKind } : {}),
    })); }
