"use client";

import { cx } from "@/lib/cx";
import { CloseSheet } from "@/components/panel/close-sheet";
import { profitabilityResultGrid } from "@/components/panel/profitability-results-copy";
import { ProfitabilityResultRow } from "@/components/panel/profitability-results-row";
import { ProfitabilityResultsPanelEmpty } from "@/components/panel/profitability-results-panel-empty";
import type { ProfitabilityResultsPanelTableProps } from "@/components/panel/profitability-results-panel-table-props";

export function ProfitabilityResultsPanelTable(props: ProfitabilityResultsPanelTableProps) {
  const {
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
  } = props;
  if (results.length === 0) return <ProfitabilityResultsPanelEmpty wider={wider} basis={basis} />;
  if (visible.length === 0) return <ProfitabilityResultsPanelEmpty wider={wider} basis={basis} noMatch />;

  return (
    <>
      <div className="elevate-1 mt-3 overflow-hidden rounded-[14px] border border-line bg-card">
        <div
          className={cx(
            "hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid",
            profitabilityResultGrid,
          )}
        >
          <span>Producto</span>
          <span className="text-right">Estimado</span>
          <span className="text-right">Utilidad</span>
          <span className="text-right">Devuelto</span>
        </div>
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
      <CloseSheet
        orders={spanOrders}
        rest={orders.filter((order) => !spanOrders.some((shown) => shown.number === order.number))}
        period={storePeriod}
        basis={basis}
        guides={guides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        fieldId="cierre-resultados"
      />
    </>
  );
}
