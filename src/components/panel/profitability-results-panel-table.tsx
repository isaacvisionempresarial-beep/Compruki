"use client";

import { type Period } from "@/lib/demo-data";
import { cx } from "@/lib/cx";
import {
  closePhrase,
  type CloseBasis,
  type CostGuide,
  type PriceGuide,
  type ProductResult,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";
import { CloseSheet } from "@/components/panel/close-sheet";
import { profitabilityResultGrid } from "@/components/panel/profitability-results-copy";
import type { SizeKind } from "@/lib/catalog";
import { ProfitabilityResultRow } from "@/components/panel/profitability-results-row";

export function ProfitabilityResultsPanelTable({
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
}) {
  if (results.length === 0) {
    return (
      <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
        <p className="mt-0.5 text-sm text-muted">
          En este período no hay pedidos confirmados ni devueltos.
          {wider ? ` En ${closePhrase(wider, basis)} sí hay.` : ""}
        </p>
      </div>
    );
  }

  if (visible.length === 0) {
    return (
      <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
        <p className="mt-0.5 text-sm text-muted">Ningún producto coincide con la búsqueda.</p>
      </div>
    );
  }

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