import { useMemo } from "react";
import {
  closeSheetText,
  costDrift,
  periodCostShiftNote,
  priceDrift,
  resultsByProduct,
  summarizeStoreOrders,
  type CloseBasis,
  type CostGuide,
  type OrderSpan,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function useCloseSheetDerived({
  orders,
  rest,
  period,
  basis,
  guides,
  priceGuides,
  costGuides,
}: {
  orders: StoreOrder[];
  rest: StoreOrder[];
  period: OrderSpan;
  basis: CloseBasis;
  guides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
}) {
  const text = useMemo(
    () => closeSheetText(orders, period, basis, guides, priceGuides, costGuides, rest),
    [orders, period, basis, guides, priceGuides, costGuides, rest],
  );
  const summary = useMemo(() => summarizeStoreOrders(orders), [orders]);
  const products = useMemo(() => resultsByProduct(orders, guides), [orders, guides]);
  const periodShift = useMemo(
    () => periodCostShiftNote(orders, costGuides, period === "todo" ? "" : "este período", period === "todo" ? [] : rest),
    [orders, costGuides, period, rest],
  );
  const drifted = orders.some((order) => priceDrift(order, priceGuides).length > 0);
  const costDrifted = orders.some((order) => costDrift(order, costGuides).length > 0);

  return { text, summary, products, periodShift, drifted, costDrifted };
}
