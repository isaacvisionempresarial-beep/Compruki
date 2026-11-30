"use client";

import Link from "next/link";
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
import type { SizeKind } from "@/lib/catalog";
import { CloseSheet } from "@/components/panel/close-sheet";
import { profitabilityResultGrid } from "@/components/panel/profitability-results-copy";
import { ProfitabilityResultRow } from "@/components/panel/profitability-results-row";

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
      <p className="mt-4 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Productos</p>
      <h3 className="mt-0.5 text-sm font-semibold">La cuenta por producto</h3>
      <p className="mt-0.5 max-w-2xl text-xs leading-5 text-muted">
        Estimado es el margen de confirmados. Utilidad es lo entregado y marcado como cobrado. Ninguna es dinero cobrado en el sitio ni el total guardado del pedido. Si la ficha de hoy es otra, el producto muestra las dos cifras y las cuentas siguen con lo guardado. Los pedidos van bajo «Ver pedidos».{" "}
        {canManageOrderMoney ? "El precio de la ficha se cambia en Catálogo." : "El precio de la ficha lo cambia el propietario en Catálogo."}
      </p>
      <nav aria-label="Vista" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
        <Link href="/panel/catalogo" className="inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle">
          Abrir catálogo
        </Link>
      </nav>
      {periodShift ? <p className="mt-3 text-sm leading-5">{periodShift}</p> : null}
      {results.length === 0 ? (
        <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">
            En este período no hay pedidos confirmados ni devueltos.
            {wider ? ` En ${closePhrase(wider, basis)} sí hay.` : ""}
          </p>
        </div>
      ) : visible.length === 0 ? (
        <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">Ningún producto coincide con la búsqueda.</p>
        </div>
      ) : (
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
      )}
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