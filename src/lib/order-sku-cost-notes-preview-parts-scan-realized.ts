import { orderRealizedMargin } from "@/lib/order-costs";
import type { CostPreviewEntry, CostPreviewPair } from "@/lib/order-sku-cost-notes-preview-parts-scan-pair";
import type { CostPreviewOrder } from "@/lib/order-sku-cost-notes-preview-parts-type";

export function scanRealized(order: CostPreviewOrder, { current, next }: CostPreviewPair, realized: CostPreviewEntry[], realizedOpen: string[]) {
  if (order.status !== "entregado" || !order.collected) return;
  const profit = typeof order.total === "number" ? orderRealizedMargin(next) : null;
  if (profit === null) realizedOpen.push(order.number);
  else realized.push({ number: order.number, before: orderRealizedMargin(current), after: profit });
}
