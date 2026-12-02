import { variantFits, type SizeKind } from "@/lib/catalog";
import type { SizeGuide } from "@/lib/order-size-gaps";
export type SizeHoldLine = { sku: string; title: string; variant?: string; sizeKind?: SizeKind };
/** Suma un pedido a `counts` por cada producto al que aún le falta talla/tamaño (una vez por producto). */
export function tallyOrderSizeHolds(lines: SizeHoldLine[], guides: SizeGuide[], counts: Map<string, { orders: number; kind: SizeKind }>) {
  const seen = new Set<string>();
  for (const line of lines) {
    const guide = guides.find((item) => item.sku === line.sku);
    if (!guide?.sizeKind || guide.variants.length === 0 || seen.has(line.sku) || variantFits(guide.variants, line.variant ?? "")) continue;
    seen.add(line.sku);
    const current = counts.get(line.sku) ?? { orders: 0, kind: guide.sizeKind };
    current.orders += 1; counts.set(line.sku, current);
  }
}
