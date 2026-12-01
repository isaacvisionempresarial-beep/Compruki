import { isSizeKind, type SizeKind } from "@/lib/catalog";
import type { CustomerCartLine } from "@/server/customer-cart";

export function parseCustomerCartLines(raw: unknown): CustomerCartLine[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => {
      const row = item as { sku?: unknown; quantity?: unknown; variant?: unknown; sizeKind?: unknown };
      const sku = String(row.sku ?? "").trim().toUpperCase();
      const quantity = Number(row.quantity);
      if (!sku || !Number.isInteger(quantity) || quantity < 1) return null;
      return {
        sku,
        quantity: Math.min(5, quantity),
        variant: typeof row.variant === "string" ? row.variant : "",
        ...(isSizeKind(row.sizeKind) ? { sizeKind: row.sizeKind as SizeKind } : {}),
      } satisfies CustomerCartLine;
    })
    .filter((line): line is CustomerCartLine => Boolean(line));
}
