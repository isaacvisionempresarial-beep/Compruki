import type { CostOrder } from "@/lib/order-costs-types";
import { orderRealizedMargin } from "@/lib/order-costs-margin-realized";

export function appliedCollectionCost(order: CostOrder) {
  return typeof order.collectionCost === "number" && orderRealizedMargin(order) !== null ? order.collectionCost : 0;
}

export function recordedReturnFreight(order: Pick<CostOrder, "status" | "returnFreight">) {
  return order.status === "devuelto" && typeof order.returnFreight === "number" ? order.returnFreight : 0;
}
