import type { CostGuide, PriceGuide, SizeGuide, StoreOrder } from "@/lib/store-order";
import { orderMatchHaystackFlags } from "@/components/panel/orders-screen-matches-order-haystack-flags";
import { orderMatchHaystackNotes } from "@/components/panel/orders-screen-matches-order-haystack-notes";

export function orderMatchHaystack(
  order: StoreOrder,
  guides: SizeGuide[],
  priceGuides: PriceGuide[],
  costGuides: CostGuide[],
) {
  return [
    ...orderMatchHaystackNotes(order, priceGuides, costGuides),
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
