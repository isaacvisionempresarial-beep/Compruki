"use client";

import { CloseSheetCopySection } from "@/components/panel/close-sheet-copy-section";
import { CloseSheetIntro } from "@/components/panel/close-sheet-intro";
import { CloseSheetProductsSection } from "@/components/panel/close-sheet-products-section";
import { CloseSheetTotalsSection } from "@/components/panel/close-sheet-totals-section";
import { useCloseSheetDerived } from "@/components/panel/close-sheet-derived";
import type {
  CloseBasis,
  CostGuide,
  OrderSpan,
  PriceGuide,
  SizeGuide,
  StoreOrder,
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
  const { text, summary, products, periodShift, drifted, costDrifted } = useCloseSheetDerived({
    orders,
    rest,
    period,
    basis,
    guides,
    priceGuides,
    costGuides,
  });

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
