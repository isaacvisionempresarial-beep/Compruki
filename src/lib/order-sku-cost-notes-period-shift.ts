import { summarizeStoreOrders } from "@/lib/order-close";
import { readyCostGuide, type CostGuide } from "@/lib/order-costs";
import type { SkuCostOrder } from "@/lib/order-sku-cost-types";
import { shiftedCostOrders } from "@/lib/order-sku-cost-notes-period-shift-apply";

export function countedCostShift(orders: SkuCostOrder[], guides: CostGuide[]) {
  const ready = guides.filter((guide) => readyCostGuide(guide));
  if (ready.length === 0 || orders.length === 0) return null;
  const { nextOrders, touched, touchedCollected } = shiftedCostOrders(orders, ready);
  if (touched === 0) return null;
  const before = summarizeStoreOrders(orders);
  const after = summarizeStoreOrders(nextOrders);
  return {
    touchedCollected, marginBefore: before.estimatedMargin.amount, marginAfter: after.estimatedMargin.amount,
    realizedBefore: before.realized.amount, realizedAfter: after.realized.amount,
  };
}
