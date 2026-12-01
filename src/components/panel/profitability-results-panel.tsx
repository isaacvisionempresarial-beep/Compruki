"use client";

import { type Period } from "@/lib/demo-data";
import type { SizeKind } from "@/lib/catalog";
import {
  type CloseBasis,
  type CostGuide,
  type PriceGuide,
  type ProductResult,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";
import { ProfitabilityResultsPanelTable } from "@/components/panel/profitability-results-panel-table";
import { ProfitabilityResultsPanelIntro } from "@/components/panel/profitability-results-panel-intro";

export function ProfitabilityResultsPanel({
  results,
  visible,
  wider,
  storePeriod,
  basis,
  spanOrders,
  orders,
  guides,
  priceGuides,
  costGuides,
  holds,
  periodShift,
  canManageOrderMoney,
}: {
  results: ProductResult[];
  visible: ProductResult[];
  wider: Period | null;
  storePeriod: Period;
  basis: CloseBasis;
  spanOrders: StoreOrder[];
  orders: StoreOrder[];
  guides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  holds: Map<string, { orders: number; kind: SizeKind }>;
  periodShift: string;
  canManageOrderMoney: boolean;
}) {
  return (
    <>
      <ProfitabilityResultsPanelIntro canManageOrderMoney={canManageOrderMoney} />
      {periodShift ? <p className="mt-3 text-sm leading-5">{periodShift}</p> : null}
      <ProfitabilityResultsPanelTable
        results={results}
        visible={visible}
        wider={wider}
        storePeriod={storePeriod}
        basis={basis}
        spanOrders={spanOrders}
        orders={orders}
        guides={guides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        holds={holds}
      />
    </>
  );
}
