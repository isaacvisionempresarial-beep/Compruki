import type { OrderLine, StoreOrder } from "@/lib/store-order";
import { buildCustomerSizeApplyResult } from "@/server/order-store-customer-size-apply-result";
import { applyOneCustomerSizeDraft } from "@/server/order-store-customer-size-apply-line";
import type { SizeDraft, SizeProduct } from "@/server/order-store-customer-size-apply-types";

export function applyCustomerSizeDrafts(
  current: StoreOrder,
  drafts: SizeDraft[],
  products: SizeProduct[],
): { error: string | null; order: StoreOrder; saved: boolean; lines?: OrderLine[] } {
  const used = new Set<number>();
  const lines: OrderLine[] = [];
  const changes: Array<{ line: OrderLine; hadChoice: boolean }> = [];

  for (const draft of drafts) {
    const applied = applyOneCustomerSizeDraft(current, draft, products, used);
    if ("error" in applied) {
      return { error: applied.error, order: applied.order, saved: false };
    }
    if (applied.change) changes.push(applied.change);
    lines.push(applied.line);
  }

  return buildCustomerSizeApplyResult(current, lines, changes);
}
