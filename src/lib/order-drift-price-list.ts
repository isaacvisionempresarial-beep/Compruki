import type { DriftLine, PriceGuide } from "@/lib/order-drift-types";
export function priceDrift(order: { lines: DriftLine[] }, guides: PriceGuide[]) {
  const drifts: Array<{ sku: string; title: string; stored: number; current: number }> = [];
  for (const line of order.lines) { const guide = guides.find((item) => item.sku === line.sku); if (!guide || guide.price === line.unitPrice) continue; drifts.push({ sku: line.sku, title: line.title, stored: line.unitPrice, current: guide.price }); }
  return drifts;
}
