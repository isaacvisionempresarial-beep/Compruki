import { isSizeKind, type SizeKind } from "@/lib/catalog";
import type { CustomerCartLine } from "@/server/customer-cart-types";
export function mapCartRow(row: Record<string, unknown>): CustomerCartLine {
  return {
    sku: String(row.sku),
    quantity: Math.min(5, Math.max(1, Number(row.quantity) || 1)),
    variant: typeof row.variant === "string" ? row.variant : "",
    ...(isSizeKind(row.size_kind) ? { sizeKind: row.size_kind as SizeKind } : {}),
  };
}
