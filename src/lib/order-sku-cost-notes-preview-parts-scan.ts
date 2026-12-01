import { orderMargin, type CostGuide } from "@/lib/order-costs";
import type { CostPreviewOrder } from "@/lib/order-sku-cost-notes-preview-parts-type";
import { scanRealized, shiftedCostPair, type CostPreviewEntry } from "@/lib/order-sku-cost-notes-preview-parts-scan-pair";

/** Recorre los pedidos que cuentan y separa márgenes y utilidad realizada con y sin costo completo. */
export function scanCostPreview(orders: CostPreviewOrder[], sku: string, guide: CostGuide) {
  const margins: CostPreviewEntry[] = [], realized: CostPreviewEntry[] = [];
  const open: string[] = [], realizedOpen: string[] = [];
  for (const order of orders) {
    const pair = shiftedCostPair(order, sku, guide);
    if (!pair) continue;
    const after = orderMargin(pair.next);
    if (after === null) open.push(order.number);
    else margins.push({ number: order.number, before: orderMargin(pair.current), after });
    scanRealized(order, pair, realized, realizedOpen);
  }
  return { margins, open, realized, realizedOpen };
}
