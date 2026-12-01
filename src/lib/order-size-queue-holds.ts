import { variantFits, type SizeKind } from "@/lib/catalog";
import type { OrderStatus } from "@/lib/demo-data";
import type { SizeGuide } from "@/lib/order-size-gaps";
import { canEditLines } from "@/lib/order-edit-gates";

export { pendingSizeHoldPhrase } from "@/lib/order-size-queue-holds-phrase";

type SizeLine = { sku: string; title: string; variant?: string; sizeKind?: SizeKind };

export function pendingSizeHolds(orders: Array<{ status: OrderStatus; lines: SizeLine[] }>, guides: SizeGuide[]) {
  const counts = new Map<string, { orders: number; kind: SizeKind }>();
  for (const order of orders) {
    if (!canEditLines(order)) continue;
    const seen = new Set<string>();
    for (const line of order.lines) {
      const guide = guides.find((item) => item.sku === line.sku);
      if (!guide?.sizeKind || guide.variants.length === 0 || seen.has(line.sku)) continue;
      if (variantFits(guide.variants, line.variant ?? "")) continue;
      seen.add(line.sku);
      const current = counts.get(line.sku) ?? { orders: 0, kind: guide.sizeKind };
      current.orders += 1;
      counts.set(line.sku, current);
    }
  }
  return counts;
}
