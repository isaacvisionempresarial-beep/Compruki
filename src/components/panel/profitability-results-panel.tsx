"use client";

import { ProfitabilityResultsPanelTable } from "@/components/panel/profitability-results-panel-table";
import { ProfitabilityResultsPanelIntro } from "@/components/panel/profitability-results-panel-intro";
import type { ProfitabilityResultsPanelProps } from "@/components/panel/profitability-results-panel-props";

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
}: ProfitabilityResultsPanelProps) {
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