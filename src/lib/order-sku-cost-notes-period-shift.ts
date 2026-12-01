import { summarizeStoreOrders } from "@/lib/order-close";
import { adoptSkuCosts, readyCostGuide, skuCostScope, type CostGuide } from "@/lib/order-costs";
import type { SkuCostOrder } from "@/lib/order-sku-cost-types";

export function countedCostShift(orders: SkuCostOrder[], guides: CostGuide[]) {
  const ready = guides.filter((guide) => readyCostGuide(guide));
  if (ready.length === 0 || orders.length === 0) return null;
  let touchedCollected = false;
  let touched = 0;
  const nextOrders = orders.map((order) => {
    if (skuCostScope(order.status) !== "cuentan") return order;
    let lines = order.lines;
    let changed = false;
    for (const guide of ready) {
      const adopted = adoptSkuCosts({ lines, total: order.total }, guide.sku, guide);
      if (adopted.mode === "reemplazar") {
        lines = adopted.lines;
        changed = true;
      }
    }
    if (!changed) return order;
    touched += 1;
    if (order.status === "entregado" && order.collected) touchedCollected = true;
    return { ...order, lines, total: order.total };
  });
  if (touched === 0) return null;
  const before = summarizeStoreOrders(orders);
  const after = summarizeStoreOrders(nextOrders);
  return {
    touchedCollected,
    marginBefore: before.estimatedMargin.amount,
    marginAfter: after.estimatedMargin.amount,
    realizedBefore: before.realized.amount,
    realizedAfter: after.realized.amount,
  };
}
