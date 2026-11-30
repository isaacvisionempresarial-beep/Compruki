"use client";

import Link from "next/link";
import { STATUS_LABEL, type Period } from "@/lib/demo-data";
import { cx } from "@/lib/cx";
import { formatCop } from "@/lib/format";
import {
  closePhrase,
  orderFocusHref,
  pendingSizeHoldPhrase,
  resultDriftNote,
  type CloseBasis,
  type CostGuide,
  type PriceGuide,
  type ProductResult,
  type ProductSource,
  type SizeCount,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";
import type { SizeKind } from "@/lib/catalog";
import { CloseSheet } from "@/components/panel/close-sheet";
import { outsideCopyNote, periodCostPreview } from "@/components/panel/profitability-screen-shared";

const resultGrid = "md:grid-cols-[minmax(0,1.5fr)_8.75rem_8.75rem_8.75rem]";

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
              resultGrid,
            )}
          >
            <span>Producto</span>
            <span className="text-right">Estimado</span>
            <span className="text-right">Utilidad</span>
            <span className="text-right">Devuelto</span>
          </div>
          <ul className="divide-y divide-line">
            {visible.map((row) => (
              <li key={row.sku} className={cx("grid items-start gap-3 px-3 py-2 md:gap-4", resultGrid)}>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold">{row.title}</h3>
                  <p className="mt-0.5 text-xs text-muted">{row.sku}</p>
                  {resultDriftNote(spanOrders, row.sku, priceGuides, costGuides) ? (
                    <p className="mt-1 text-xs leading-5 text-warning">{resultDriftNote(spanOrders, row.sku, priceGuides, costGuides)}</p>
                  ) : null}
                  {periodCostPreview(spanOrders, orders, row.sku, costGuides) ? (
                    <p className="mt-1 text-xs leading-5">{periodCostPreview(spanOrders, orders, row.sku, costGuides)}</p>
                  ) : null}
                  {outsideCopyNote(orders, row.sku, costGuides) ? (
                    <p className="mt-1 text-xs leading-5">{outsideCopyNote(orders, row.sku, costGuides)}</p>
                  ) : null}
                  {row.sizes.length > 0 ? (
                    <ul className="mt-2 grid gap-1 text-sm leading-5" aria-label={`Tallas o tamaños de ${row.title}`}>
                      {row.sizes.map((size) => (
                        <li key={size.label}>
                          <span className="font-semibold">{size.label}.</span> {sizeCountPhrase(size)}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {holds.get(row.sku) ? (
                    <p className="mt-2 text-sm leading-5 text-warning">
                      {pendingSizeHoldPhrase(holds.get(row.sku)!.orders, holds.get(row.sku)!.kind)}
                    </p>
                  ) : null}
                  {row.sources.length > 0 ? (
                    <details className="mt-3">
                      <summary className="cursor-pointer">
                        <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Fuentes</span>
                        <span className="mt-0.5 block text-sm font-semibold text-accent-strong">Ver pedidos ({row.sources.length})</span>
                      </summary>
                      <ul className="mt-2 space-y-1 text-sm leading-5">
                        {row.sources.map((source) => (
                          <li key={source.number}>
                            <a href={orderFocusHref(source.number)} className="font-semibold text-accent-strong">
                              {source.number}
                            </a>
                            <span className="text-muted">
                              {" "}
                              · {STATUS_LABEL[source.status]}. {sourceNote(source)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : null}
                </div>
                <ResultFigure
                  label="Estimado"
                  value={figureValue(row.confirmedUnits, row.estimatedMissingUnits, row.estimatedMargin)}
                  detail={`${confirmedLabel(row.confirmedUnits)}. Total guardado ${formatCop(row.confirmedAmount)}.`}
                />
                <ResultFigure
                  label="Utilidad"
                  value={figureValue(row.realizedUnits, row.realizedMissingUnits, row.realizedMargin)}
                  detail={
                    row.realizedUnits > 0 && row.realizedMissingUnits === row.realizedUnits
                      ? `Utilidad realizada · ${realizedLabel(row.realizedUnits)}. Sin costo, no entra. No es el total guardado.`
                      : `Utilidad realizada · ${realizedLabel(row.realizedUnits)}. No es el total guardado.`
                  }
                />
                <ResultFigure
                  label="Devuelto"
                  value={formatCop(row.returnedAmount)}
                  detail={
                    row.returnFreight > 0
                      ? `${unitLabel(row.returnedUnits)}. Total guardado. Flete ${formatCop(row.returnFreight)} resta de la utilidad.`
                      : `${unitLabel(row.returnedUnits)}. Total guardado. No entra a la utilidad.`
                  }
                />
              </li>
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

function sourceNote(source: ProductSource) {
  const base = source.returned
    ? "Sale del margen y de la utilidad."
    : source.realized && source.missingCost
      ? "Sin costo guardado, no entra el monto en la utilidad."
      : source.realized
        ? "Entra en el margen estimado y en la utilidad realizada."
        : source.missingCost
          ? "Sin costo guardado, no suma margen."
          : "Entra en el margen estimado. Todavía no está en la utilidad realizada.";
  return `${base} No es dinero cobrado ni el total guardado.`;
}

function sizeCountPhrase(size: SizeCount) {
  const parts: string[] = [];
  if (size.confirmedUnits === 1) parts.push("1 confirmada");
  else if (size.confirmedUnits > 1) parts.push(`${size.confirmedUnits} confirmadas`);
  if (size.returnedUnits === 1) parts.push("1 devuelta");
  else if (size.returnedUnits > 1) parts.push(`${size.returnedUnits} devueltas`);
  return parts.join(" · ");
}

function unitLabel(count: number) {
  return count === 1 ? "1 unidad" : `${count} unidades`;
}

function confirmedLabel(count: number) {
  return count === 1 ? "1 unidad confirmada" : `${count} unidades confirmadas`;
}

function realizedLabel(count: number) {
  return count === 1 ? "1 unidad entregada y cobrada" : `${count} unidades entregadas y cobradas`;
}

function figureValue(units: number, missing: number, amount: number) {
  if (units > 0 && missing === units) return "Sin costo guardado";
  return formatCop(amount);
}

function ResultFigure({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="md:pt-0.5 md:text-right">
      <p className="mb-1 text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:sr-only">{label}</p>
      <p className="text-base font-extrabold tabular-nums">{value}</p>
      <p className="mt-1 text-xs leading-5 text-muted">{detail}</p>
    </div>
  );
}