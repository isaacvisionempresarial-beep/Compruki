import { formatCop } from "@/lib/format";
import { resultsByProduct } from "@/lib/store-order";
import { CloseSheetProductsRowMetric as Metric } from "@/components/panel/close-sheet-products-row-metric";

type ProductResultRow = ReturnType<typeof resultsByProduct>[number];

export function CloseSheetProductsRowMetrics({ row }: { row: ProductResultRow }) {
  return (
    <dl className="mt-2 grid gap-1.5 text-xs sm:grid-cols-3">
      <Metric label="Margen est." value={row.confirmedUnits > 0 ? formatCop(row.estimatedMargin) : "—"}
        note={row.confirmedUnits > 0 ? `${row.confirmedUnits} u. · total ${formatCop(row.confirmedAmount)}` : "Sin confirmadas"} />
      <Metric label="Utilidad" value={row.realizedUnits > 0 && row.realizedMissingUnits === row.realizedUnits ? "Sin costo" : row.realizedUnits > 0 ? formatCop(row.realizedMargin) : "—"}
        note={row.realizedUnits > 0 ? `${row.realizedUnits} u. entregada${row.realizedUnits === 1 ? "" : "s"} cobrada${row.realizedUnits === 1 ? "" : "s"}` : "Todavía no entra"} />
      <Metric label="Devuelto" value={formatCop(row.returnedAmount)} note={row.returnFreight > 0 ? `Flete ${formatCop(row.returnFreight)}` : "No entra a utilidad"} />
    </dl>
  );
}
