import { skuCostScope, type CostGuide } from "@/lib/order-costs";
import type { SkuCostOrder } from "@/lib/order-sku-cost-types";
import { shiftedOrderLines } from "@/lib/order-sku-cost-notes-period-shift-lines";

export function shiftedCostOrders(orders: SkuCostOrder[], ready: CostGuide[]) {
  let touchedCollected = false, touched = 0;
  const nextOrders = orders.map((order) => {
    const lines = skuCostScope(order.status) === "cuentan" ? shiftedOrderLines(order, ready) : null;
    if (!lines) return order;
    touched += 1;
    if (order.status === "entregado" && order.collected) touchedCollected = true;
    return { ...order, lines, total: order.total };
  });
  return { nextOrders, touched, touchedCollected };
}
