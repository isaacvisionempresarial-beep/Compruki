"use client";

import { formatCop } from "@/lib/format";
import type { ProductResult } from "@/lib/store-order";
import {
  confirmedLabel,
  figureValue,
  realizedLabel,
  unitLabel,
} from "@/components/panel/profitability-results-copy";
import { ResultFigure } from "@/components/panel/profitability-results-figure";

export function ProfitabilityResultRowFigures({ row }: { row: ProductResult }) {
  return (
    <>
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
    </>
  );
}
