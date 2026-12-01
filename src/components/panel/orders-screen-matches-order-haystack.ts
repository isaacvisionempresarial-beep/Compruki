import {
  accountHoldNote,
  costDrift,
  costDriftNote,
  orderCostCopyNote,
  orderPriceStayNote,
  priceDrift,
  type CostGuide,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";
import { orderMatchHaystackFlags } from "@/components/panel/orders-screen-matches-order-haystack-flags";

export function orderMatchHaystack(
  order: StoreOrder,
  guides: SizeGuide[],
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
    order.number,
    order.customerName,
    order.city,
    order.department ?? "",
    order.phone,
    order.document ?? "",
    order.address,
    order.reference,
    order.providerRef ?? "",
    order.internalNote ?? "",
    order.customerReason ?? "",
    order.buyerNote ?? "",
    order.customerNotifiedAt ? "avisé" : "",
    order.buyerNoteSeenAt ? "leí aviso" : "",
    order.campaignEntry ? "campaña" : "",
    ...orderMatchHaystackFlags(order, guides),
    ...order.lines.flatMap((line) => [line.title, line.sku, line.variant ?? ""]),
  ];
}
