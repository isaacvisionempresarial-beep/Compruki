import type { CustomerCartLine } from "@/server/customer-cart-types";

export function buildCartRows(userId: string, tenantId: string, lines: CustomerCartLine[]) {
  return lines.map((line) => ({
    user_id: userId,
    tenant_id: tenantId,
    sku: line.sku,
    quantity: Math.min(5, Math.max(1, line.quantity)),
    variant: line.variant ?? "",
    size_kind: line.sizeKind ?? null,
    updated_at: new Date().toISOString(),
  }));
}
