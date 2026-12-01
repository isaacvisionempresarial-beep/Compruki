import type { CostOrder } from "@/lib/order-costs-types";

export function orderRealizedMargin(order: CostOrder) {
  if (order.status !== "entregado" || !order.collected) return null;
  let cost = 0, commissions = 0, estimatedShipping = 0;
  for (const line of order.lines) {
    if (typeof line.unitCost !== "number" || typeof line.unitCommissions !== "number" || (typeof order.actualShipping !== "number" && typeof line.unitShipping !== "number")) return null;
    cost += line.unitCost * line.quantity;
    commissions += line.unitCommissions * line.quantity;
    if (typeof line.unitShipping === "number") estimatedShipping += line.unitShipping * line.quantity;
  }
  const shipping = typeof order.actualShipping === "number" ? order.actualShipping : estimatedShipping;
  const fees = typeof order.collectionCost === "number" ? order.collectionCost : commissions;
  return order.total - cost - fees - shipping;
}
