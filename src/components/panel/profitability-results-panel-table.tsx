"use client";

import { ProfitabilityResultRow } from "@/components/panel/profitability-results-row";
import { ProfitabilityResultsPanelEmpty } from "@/components/panel/profitability-results-panel-empty";
import { ProfitabilityResultsPanelTableHeader } from "@/components/panel/profitability-results-panel-table-header";
import { ProfitabilityResultsPanelTableSheet } from "@/components/panel/profitability-results-panel-table-sheet";
import type { ProfitabilityResultsPanelTableProps } from "@/components/panel/profitability-results-panel-table-props";

export function ProfitabilityResultsPanelTable(props: ProfitabilityResultsPanelTableProps) {
  const { results, visible, wider, storePeriod, basis, spanOrders, orders, guides, priceGuides, costGuides, holds } =
    props;
  if (results.length === 0) return <ProfitabilityResultsPanelEmpty wider={wider} basis={basis} />;
  if (visible.length === 0) return <ProfitabilityResultsPanelEmpty wider={wider} basis={basis} noMatch />;

  return (
    <>
      <div className="elevate-1 mt-3 overflow-hidden rounded-[14px] border border-line bg-card">
        <ProfitabilityResultsPanelTableHeader />
        <ul className="divide-y divide-line">
          {visible.map((row) => (
            <ProfitabilityResultRow
              key={row.sku}
              row={row}
              spanOrders={spanOrders}
              orders={orders}
              priceGuides={priceGuides}
              costGuides={costGuides}
              holds={holds}
            />
          ))}
        </ul>
      </div>
      <ProfitabilityResultsPanelTableSheet
        spanOrders={spanOrders}
        orders={orders}
        storePeriod={storePeriod}
        basis={basis}
        guides={guides}
        priceGuides={priceGuides}
        costGuides={costGuides}
      />
    </>
  );
}