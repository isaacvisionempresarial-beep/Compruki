import { adoptSkuCosts, orderMargin, orderRealizedMargin, skuCostScope, type CostGuide } from "@/lib/order-costs";
import type { SkuCostLine, SkuCostOrder } from "@/lib/order-sku-cost-types";
import type { CostPreviewOrder } from "@/lib/order-sku-cost-notes-preview-parts-type";

/** Recorre los pedidos que cuentan y separa márgenes y utilidad realizada con y sin costo completo. */
export function scanCostPreview(orders: CostPreviewOrder[], sku: string, guide: CostGuide) {
  const margins: Array<{ number: string; before: number | null; after: number }> = [], realized: typeof margins = [];
  const open: string[] = [], realizedOpen: string[] = [];
  for (const order of orders) {
    if (skuCostScope(order.status) !== "cuentan" || order.lines.some((line) => typeof line.quantity !== "number")) continue;
    const adopted = adoptSkuCosts({ lines: order.lines as SkuCostLine[], total: order.total ?? 0 }, sku, guide);
    if (adopted.error || adopted.mode !== "reemplazar") continue;
    const current = { ...order, total: order.total ?? 0 } as SkuCostOrder;
    const next = { ...order, lines: adopted.lines, total: order.total ?? 0 } as SkuCostOrder;
    const after = orderMargin(next);
    if (after === null) open.push(order.number);
    else margins.push({ number: order.number, before: orderMargin(current), after });
    if (order.status === "entregado" && order.collected) {
      const profit = typeof order.total === "number" ? orderRealizedMargin(next) : null;
      if (profit === null) realizedOpen.push(order.number);
      else realized.push({ number: order.number, before: orderRealizedMargin(current), after: profit });
    }
  }
  return { margins, open, realized, realizedOpen };
}
