"use client";

import { ProfitabilityResultsPanelEmpty } from "@/components/panel/profitability-results-panel-empty";
import { ProfitabilityResultsPanelTableList } from "@/components/panel/profitability-results-panel-table-list";
import { ProfitabilityResultsPanelTableSheet } from "@/components/panel/profitability-results-panel-table-sheet";
import type { ProfitabilityResultsPanelTableProps } from "@/components/panel/profitability-results-panel-table-props";

export function ProfitabilityResultsPanelTable(props: ProfitabilityResultsPanelTableProps) {
  const { results, visible, wider, storePeriod, basis, spanOrders, orders, guides, priceGuides, costGuides, holds } = props;
  if (results.length === 0) return <ProfitabilityResultsPanelEmpty wider={wider} basis={basis} />;
  if (visible.length === 0) return <ProfitabilityResultsPanelEmpty wider={wider} basis={basis} noMatch />;
  return (
    <>
      <ProfitabilityResultsPanelTableList visible={visible} spanOrders={spanOrders} orders={orders} priceGuides={priceGuides} costGuides={costGuides} holds={holds} />
      <ProfitabilityResultsPanelTableSheet spanOrders={spanOrders} orders={orders} storePeriod={storePeriod} basis={basis} guides={guides} priceGuides={priceGuides} costGuides={costGuides} />
    </>
  );
}
