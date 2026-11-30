"use client";

import Link from "next/link";
import { CloseSheet } from "@/components/panel/close-sheet";
import { STATUS_LABEL, type Period } from "@/lib/demo-data";
import { cx } from "@/lib/cx";
import { formatCop } from "@/lib/format";
import {
  closePhrase,
  orderFocusHref,
  outsideCostCopyNote,
  resultDriftNote,
  skuCostPreviewNote,
  storedSkuLines,
  type CloseBasis,
  type CostGuide,
  type PriceGuide,
  type ProductResult,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

const homeProductGrid = "md:grid-cols-[minmax(0,1.4fr)_minmax(7.5rem,1fr)_minmax(7.5rem,1fr)_minmax(7.5rem,1fr)]";

function outsideCopyNote(all: StoreOrder[], sku: string, guides: CostGuide[]) {
  const guide = guides.find((item) => item.sku === sku);
  if (!guide) return "";
  return outsideCostCopyNote(storedSkuLines(all, sku), guide);
}

function periodCostPreview(shown: StoreOrder[], all: StoreOrder[], sku: string, guides: CostGuide[]) {
  const guide = guides.find((item) => item.sku === sku);
  if (!guide) return "";
  const seen = new Set(shown.map((order) => order.number));
  return skuCostPreviewNote(shown, sku, guide, "este período", all.filter((order) => !seen.has(order.number)));
}

export function productSearchHaystack(
  row: ProductResult,
  storeInPeriod: StoreOrder[],
  storeOrders: StoreOrder[],
  priceGuides: PriceGuide[],
  costGuides: CostGuide[],
) {
  return [
    row.title,
    row.sku,
    resultDriftNote(storeInPeriod, row.sku, priceGuides, costGuides),
    periodCostPreview(storeInPeriod, storeOrders, row.sku, costGuides),
    outsideCopyNote(storeOrders, row.sku, costGuides),
    ...row.sizes.map((size) => size.label),
    ...row.sources.map((source) => source.number),
  ];
}

function HomeProductFigure({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="md:pt-0.5 md:text-right">
      <p className="mb-1 text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:sr-only">{label}</p>
      <p className="text-base font-extrabold tabular-nums">{value}</p>
      <p className="mt-1 text-xs leading-5 text-muted">{detail}</p>
    </div>
  );
}

function productFigure(units: number, missing: number, amount: number) {
  if (units === 0) return formatCop(0);
  if (missing === units) return "sin costo guardado";
  return formatCop(amount);
}

export function DashboardProductSection({
  productResults,
  productRows,
  widerStorePeriod,
  storePeriod,
  basis,
  storeInPeriod,
  storeOrders,
  sizeGuides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: {
  productResults: ProductResult[];
  productRows: ProductResult[];
  widerStorePeriod: Period | null;
  storePeriod: Period;
  basis: CloseBasis;
  storeInPeriod: StoreOrder[];
  storeOrders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
}) {
  return (
    <section className="mt-4" aria-labelledby="por-producto">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Productos</p>
          <h2 id="por-producto" className="mt-0.5 text-base font-bold">
            Por producto ({productResults.length})
          </h2>
          <p className="mt-0.5 text-xs text-muted">Mismo período y fecha que las cifras de arriba.</p>
        </div>
        <nav aria-label="Vista" className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
          <Link
            href="/panel/rentabilidad"
            className="inline-flex h-8 items-center rounded-[10px] border border-line bg-canvas px-2.5 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Rentabilidad
          </Link>
        </nav>
      </div>
      {productResults.length === 0 ? (
        <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">
            {productRows.length > 0
              ? "Ningún producto coincide con la búsqueda."
              : `En este período no hay pedidos confirmados ni devueltos.${widerStorePeriod ? ` En ${closePhrase(widerStorePeriod, basis)} sí hay.` : ""}`}
          </p>
        </div>
      ) : (
        <div className="elevate-1 mt-3 overflow-hidden rounded-[14px] border border-line bg-card">
          <div
            className={cx(
              "hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid",
              homeProductGrid,
            )}
          >
            <span>Producto</span>
            <span className="text-right">Margen estimado</span>
            <span className="text-right">Utilidad realizada</span>
            <span className="text-right">Devuelto</span>
          </div>
          <ul className="divide-y divide-line">
            {productResults.map((row) => (
              <li key={row.sku} className={cx("grid items-start gap-3 px-3 py-2 md:gap-4", homeProductGrid)}>
                <div className="min-w-0">
                  <p className="text-base font-bold">{row.title}</p>
                  <p className="mt-1 text-xs text-muted">{row.sku}</p>
                  {resultDriftNote(storeInPeriod, row.sku, priceGuides, costGuides) ? (
                    <p className="mt-1 text-xs leading-5 text-warning">
                      {resultDriftNote(storeInPeriod, row.sku, priceGuides, costGuides)}
                    </p>
                  ) : null}
                  {periodCostPreview(storeInPeriod, storeOrders, row.sku, costGuides) ? (
                    <p className="mt-1 text-xs leading-5">
                      {periodCostPreview(storeInPeriod, storeOrders, row.sku, costGuides)}
                    </p>
                  ) : null}
                  {outsideCopyNote(storeOrders, row.sku, costGuides) ? (
                    <p className="mt-1 text-xs leading-5">{outsideCopyNote(storeOrders, row.sku, costGuides)}</p>
                  ) : null}
                  {row.sources.length > 0 ? (
                    <ul className="mt-2 space-y-1 text-sm leading-5">
                      {row.sources.map((source) => (
                        <li key={source.number}>
                          <Link href={orderFocusHref(source.number)} className="font-semibold text-accent-strong">
                            {source.number}
                          </Link>
                          <span className="text-muted"> · {STATUS_LABEL[source.status]}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
                <HomeProductFigure
                  label="Margen estimado"
                  value={productFigure(row.confirmedUnits, row.estimatedMissingUnits, row.estimatedMargin)}
                  detail={
                    row.confirmedUnits > 0
                      ? `${row.confirmedUnits === 1 ? "1 unidad confirmada" : `${row.confirmedUnits} unidades confirmadas`}. Total guardado ${formatCop(row.confirmedAmount)}.`
                      : "Sin unidades confirmadas en este período."
                  }
                />
                <HomeProductFigure
                  label="Utilidad realizada"
                  value={productFigure(row.realizedUnits, row.realizedMissingUnits, row.realizedMargin)}
                  detail={
                    row.realizedUnits > 0 && row.realizedMissingUnits === row.realizedUnits
                      ? canManageOrderMoney
                        ? "Sin costo, no entra en la utilidad."
                        : "Sin costo, no entra en la utilidad. Lo copia el propietario."
                      : row.realizedUnits > 0
                        ? `${row.realizedUnits === 1 ? "1 unidad entregada y cobrada" : `${row.realizedUnits} unidades entregadas y cobradas`}`
                        : "Todavía no entra en la utilidad."
                  }
                />
                <HomeProductFigure
                  label="Devuelto"
                  value={formatCop(row.returnedAmount)}
                  detail={
                    row.returnFreight > 0
                      ? `Total guardado. Flete de devolución ${formatCop(row.returnFreight)} que resta de la utilidad.`
                      : "Total guardado. No entra a la utilidad."
                  }
                />
              </li>
            ))}
          </ul>
        </div>
      )}
      <CloseSheet
        orders={storeInPeriod}
        rest={storeOrders.filter((order) => !storeInPeriod.some((shown) => shown.number === order.number))}
        period={storePeriod}
        basis={basis}
        guides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        fieldId="cierre-tienda"
      />
    </section>
  );
}
