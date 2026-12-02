import { adoptSkuCosts, type CostGuide } from "@/lib/order-costs";
import type { SkuCostOrder } from "@/lib/order-sku-cost-types";

/** Líneas del pedido tras copiar cada ficha lista, o null si ninguna cambia. */
export function shiftedOrderLines(order: SkuCostOrder, ready: CostGuide[]) {
  let lines = order.lines, changed = false;
  for (const guide of ready) {
    const adopted = adoptSkuCosts({ lines, total: order.total }, guide.sku, guide);
    if (adopted.mode === "reemplazar") { lines = adopted.lines; changed = true; }
  }
  return changed ? lines : null;
}
