"use client";

import { useMemo } from "react";
import { CloseSheetCopySection } from "@/components/panel/close-sheet-copy-section";
import { CloseSheetIntro } from "@/components/panel/close-sheet-intro";
import { CloseSheetProductsSection } from "@/components/panel/close-sheet-products-section";
import { CloseSheetTotalsSection } from "@/components/panel/close-sheet-totals-section";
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

export function CloseSheet({
  orders,
  rest = [],
  period,
  basis,
  guides = [],
  priceGuides = [],
  costGuides = [],
  fieldId,
}: {
  orders: StoreOrder[];
  rest?: StoreOrder[];
  period: OrderSpan;
  basis: CloseBasis;
  guides?: SizeGuide[];
  priceGuides?: PriceGuide[];
  costGuides?: CostGuide[];
  fieldId: string;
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

  return (
    <section className="mt-3" aria-labelledby={`${fieldId}-titulo`}>
      <CloseSheetIntro
        fieldId={fieldId}
        period={period}
        basis={basis}
        drifted={drifted}
        costDrifted={costDrifted}
        periodShift={periodShift}
      />
      <CloseSheetTotalsSection summary={summary} />
      <CloseSheetProductsSection
        period={period}
        products={products}
        orders={orders}
        priceGuides={priceGuides}
        costGuides={costGuides}
      />
      <CloseSheetCopySection fieldId={fieldId} text={text} />
    </section>
  );
}
