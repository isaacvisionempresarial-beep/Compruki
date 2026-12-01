import type { CostLine, CostOrder } from "@/lib/order-costs-types";

export function lineMargin(line: CostLine) {
  const { unitCost: cost, unitShipping: shipping, unitCommissions: commissions } = line;
  if (typeof cost !== "number" || typeof shipping !== "number" || typeof commissions !== "number") return null;
  return (line.unitPrice - cost - shipping - commissions) * line.quantity;
}

export function orderMargin(order: { lines: CostLine[] }) {
  let sum = 0;
  for (const line of order.lines) {
    const margin = lineMargin(line);
    if (margin === null) return null;
    sum += margin;
  }
  return sum;
}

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

export function appliedCollectionCost(order: CostOrder) {
  return typeof order.collectionCost === "number" && orderRealizedMargin(order) !== null ? order.collectionCost : 0;
}

export function recordedReturnFreight(order: Pick<CostOrder, "status" | "returnFreight">) {
  return order.status === "devuelto" && typeof order.returnFreight === "number" ? order.returnFreight : 0;
}
