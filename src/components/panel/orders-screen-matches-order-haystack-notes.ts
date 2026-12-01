import {
  accountHoldNote,
  costDrift,
  costDriftNote,
  orderCostCopyNote,
  orderPriceStayNote,
  priceDrift,
  type CostGuide,
  type PriceGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function orderMatchHaystackNotes(
  order: StoreOrder,
  priceGuides: PriceGuide[],
  costGuides: CostGuide[],
) {
  return [
    orderPriceStayNote(order, priceGuides),
    costDriftNote(costDrift(order, costGuides)),
    orderCostCopyNote(order, costGuides),
    priceDrift(order, priceGuides).length > 0 || costDrift(order, costGuides).length > 0
      ? accountHoldNote(order.status)
      : "",
  ];
}
