import { rowWarnings } from "@/components/panel/orders-screen-shared";
import {
  accountHoldNote,
  costDrift,
  costDriftNote,
  orderCostCopyNote,
  orderPriceStayNote,
  type CostGuide,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function ordersListRowDerived(
  order: StoreOrder,
  sizeGuides: SizeGuide[],
  priceGuides: PriceGuide[],
  costGuides: CostGuide[],
  canManageOrderMoney: boolean,
) {
  const notes = rowWarnings(order, sizeGuides, canManageOrderMoney);
  const drift = orderPriceStayNote(order, priceGuides);
  const costNote = costDriftNote(costDrift(order, costGuides));
  const copyNote = orderCostCopyNote(order, costGuides);
  const hold = drift || costNote ? accountHoldNote(order.status) : "";
  return { notes, drift, costNote, copyNote, hold };
}