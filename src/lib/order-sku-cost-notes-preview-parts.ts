import {
  adoptSkuCosts,
  orderMargin,
  orderRealizedMargin,
  skuCostScope,
  type CostGuide,
} from "@/lib/order-costs";
import type { SkuCostLine, SkuCostOrder } from "@/lib/order-sku-cost-types";
import { buildCostPreviewParts } from "@/lib/order-sku-cost-notes-preview-parts-build";
import type { CostPreviewOrder } from "@/lib/order-sku-cost-notes-preview-parts-type";

export type { CostPreviewOrder } from "@/lib/order-sku-cost-notes-preview-parts-type";

export function costPreviewParts(orders: CostPreviewOrder[], sku: string, guide: CostGuide, place: string) {
  const margins: Array<{ number: string; before: number | null; after: number }> = [];
  const open: string[] = [];
  const realized: Array<{ number: string; before: number | null; after: number }> = [];
  const realizedOpen: string[] = [];
  for (const order of orders) {
    if (skuCostScope(order.status) !== "cuentan") continue;
    if (order.lines.some((line) => typeof line.quantity !== "number")) continue;
    const adopted = adoptSkuCosts({ lines: order.lines as SkuCostLine[], total: order.total ?? 0 }, sku, guide);
    if (adopted.error || adopted.mode !== "reemplazar") continue;
    const current = { ...order, total: order.total ?? 0 } as SkuCostOrder;
    const next = { ...order, lines: adopted.lines, total: order.total ?? 0 } as SkuCostOrder;
    const after = orderMargin(next);
    if (after === null) open.push(order.number);
    else margins.push({ number: order.number, before: orderMargin(current), after });
    if (order.status === "entregado" && order.collected) {
      if (typeof order.total !== "number") realizedOpen.push(order.number);
      else {
        const profit = orderRealizedMargin(next);
        if (profit === null) realizedOpen.push(order.number);
        else realized.push({ number: order.number, before: orderRealizedMargin(current), after: profit });
      }
    }
  }
  return buildCostPreviewParts({
    margins,
    open,
    realized,
    realizedOpen,
    countedWhere: place ? ` de ${place}` : "",
  });
}
