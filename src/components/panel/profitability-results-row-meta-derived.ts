import {
  pendingSizeHoldPhrase,
  resultDriftNote,
  type CostGuide,
  type PriceGuide,
  type ProductResult,
  type StoreOrder,
} from "@/lib/store-order";
import type { SizeKind } from "@/lib/catalog";
import { outsideCopyNote, periodCostPreview } from "@/components/panel/profitability-screen-shared";

export function profitabilityResultRowMetaDerived(
  row: ProductResult,
  spanOrders: StoreOrder[],
  orders: StoreOrder[],
  priceGuides: PriceGuide[],
  costGuides: CostGuide[],
  holds: Map<string, { orders: number; kind: SizeKind }>,
) {
  const drift = resultDriftNote(spanOrders, row.sku, priceGuides, costGuides);
  const periodCost = periodCostPreview(spanOrders, orders, row.sku, costGuides);
  const outsideCopy = outsideCopyNote(orders, row.sku, costGuides);
  const hold = holds.get(row.sku);
  const holdPhrase = hold ? pendingSizeHoldPhrase(hold.orders, hold.kind) : null;
  return { drift, periodCost, outsideCopy, holdPhrase };
}