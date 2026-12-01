import { ProfitabilityResultRow } from "@/components/panel/profitability-results-row";
import { ProfitabilityResultsPanelTableHeader } from "@/components/panel/profitability-results-panel-table-header";
import type { ProfitabilityResultsPanelTableProps as Props } from "@/components/panel/profitability-results-panel-table-props";

export function ProfitabilityResultsPanelTableList({ visible, spanOrders, orders, priceGuides, costGuides, holds }: Pick<Props, "visible" | "spanOrders" | "orders" | "priceGuides" | "costGuides" | "holds">) {
  return (
    <div className="elevate-1 mt-3 overflow-hidden rounded-[14px] border border-line bg-card">
      <ProfitabilityResultsPanelTableHeader />
      <ul className="divide-y divide-line">
        {visible.map((row) => (
          <ProfitabilityResultRow key={row.sku} row={row} spanOrders={spanOrders} orders={orders} priceGuides={priceGuides} costGuides={costGuides} holds={holds} />
        ))}
      </ul>
    </div>
  );
}
