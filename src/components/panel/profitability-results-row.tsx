"use client";

import { ProfitabilityResultRowMeta } from "@/components/panel/profitability-results-row-meta";
import { cx } from "@/lib/cx";
import { formatCop } from "@/lib/format";
import {
  type CostGuide,
  type PriceGuide,
  type ProductResult,
  type StoreOrder,
} from "@/lib/store-order";
import type { SizeKind } from "@/lib/catalog";
import {
  confirmedLabel,
  figureValue,
  profitabilityResultGrid,
  realizedLabel,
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
  return (
    <li className={cx("grid items-start gap-3 px-3 py-2 md:gap-4", profitabilityResultGrid)}>
      <ProfitabilityResultRowMeta
        row={row}
        spanOrders={spanOrders}
        orders={orders}
        priceGuides={priceGuides}
        costGuides={costGuides}
        holds={holds}
      />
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