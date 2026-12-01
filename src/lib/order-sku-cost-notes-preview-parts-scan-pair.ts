import { adoptSkuCosts, orderRealizedMargin, skuCostScope, type CostGuide } from "@/lib/order-costs";
import type { SkuCostLine, SkuCostOrder } from "@/lib/order-sku-cost-types";
import type { CostPreviewOrder } from "@/lib/order-sku-cost-notes-preview-parts-type";

export type CostPreviewPair = { current: SkuCostOrder; next: SkuCostOrder };
export type CostPreviewEntry = { number: string; before: number | null; after: number };

/** Pedido antes y después de copiar el costo de la ficha; null si no cuenta o no cambia. */
export function shiftedCostPair(order: CostPreviewOrder, sku: string, guide: CostGuide): CostPreviewPair | null {
  if (skuCostScope(order.status) !== "cuentan" || order.lines.some((line) => typeof line.quantity !== "number")) return null;
  const adopted = adoptSkuCosts({ lines: order.lines as SkuCostLine[], total: order.total ?? 0 }, sku, guide);
  if (adopted.error || adopted.mode !== "reemplazar") return null;
  return {
    current: { ...order, total: order.total ?? 0 } as SkuCostOrder, next: { ...order, lines: adopted.lines, total: order.total ?? 0 } as SkuCostOrder,
  };
}

export function scanRealized(order: CostPreviewOrder, { current, next }: CostPreviewPair, realized: CostPreviewEntry[], realizedOpen: string[]) {
  if (order.status !== "entregado" || !order.collected) return; const profit = typeof order.total === "number" ? orderRealizedMargin(next) : null;
  if (profit === null) realizedOpen.push(order.number);
  else realized.push({ number: order.number, before: orderRealizedMargin(current), after: profit });
}
