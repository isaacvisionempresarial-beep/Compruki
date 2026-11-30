"use client";

import { STATUS_LABEL } from "@/lib/demo-data";
import { cx } from "@/lib/cx";
import { formatCop } from "@/lib/format";
import {
  orderFocusHref,
  pendingSizeHoldPhrase,
  resultDriftNote,
  type CostGuide,
  type PriceGuide,
  type ProductResult,
  type StoreOrder,
} from "@/lib/store-order";
import type { SizeKind } from "@/lib/catalog";
import { outsideCopyNote, periodCostPreview } from "@/components/panel/profitability-screen-shared";
import {
  confirmedLabel,
  figureValue,
  profitabilityResultGrid,
  realizedLabel,
  sizeCountPhrase,
  sourceNote,
  unitLabel,
} from "@/components/panel/profitability-results-copy";
import { ResultFigure } from "@/components/panel/profitability-results-figure";

export function ProfitabilityResultRow({
  row,
  spanOrders,
  orders,
  priceGuides,
  costGuides,
  holds,
}: {
  row: ProductResult;
  spanOrders: StoreOrder[];
  orders: StoreOrder[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  holds: Map<string, { orders: number; kind: SizeKind }>;
}) {
  const drift = resultDriftNote(spanOrders, row.sku, priceGuides, costGuides);
  const periodCost = periodCostPreview(spanOrders, orders, row.sku, costGuides);
  const outsideCopy = outsideCopyNote(orders, row.sku, costGuides);
  const hold = holds.get(row.sku);
  return (
    <li className={cx("grid items-start gap-3 px-3 py-2 md:gap-4", profitabilityResultGrid)}>
      <div className="min-w-0">
        <h3 className="text-sm font-bold">{row.title}</h3>
        <p className="mt-0.5 text-xs text-muted">{row.sku}</p>
        {drift ? <p className="mt-1 text-xs leading-5 text-warning">{drift}</p> : null}
        {periodCost ? <p className="mt-1 text-xs leading-5">{periodCost}</p> : null}
        {outsideCopy ? <p className="mt-1 text-xs leading-5">{outsideCopy}</p> : null}
        {row.sizes.length > 0 ? (
          <ul className="mt-2 grid gap-1 text-sm leading-5" aria-label={`Tallas o tamaños de ${row.title}`}>
            {row.sizes.map((size) => (
              <li key={size.label}>
                <span className="font-semibold">{size.label}.</span> {sizeCountPhrase(size)}
              </li>
            ))}
          </ul>
        ) : null}
        {hold ? (
          <p className="mt-2 text-sm leading-5 text-warning">{pendingSizeHoldPhrase(hold.orders, hold.kind)}</p>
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
  );
}