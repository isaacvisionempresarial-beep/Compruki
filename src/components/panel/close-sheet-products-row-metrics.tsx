import { formatCop } from "@/lib/format";
import { resultsByProduct } from "@/lib/store-order";

type ProductResultRow = ReturnType<typeof resultsByProduct>[number];

export function CloseSheetProductsRowMetrics({ row }: { row: ProductResultRow }) {
  return (
    <dl className="mt-2 grid gap-1.5 text-xs sm:grid-cols-3">
      <div>
        <dt className="font-bold tracking-[0.06em] text-muted uppercase">Margen est.</dt>
        <dd className="mt-0.5 font-semibold tabular-nums">
          {row.confirmedUnits > 0 ? formatCop(row.estimatedMargin) : "—"}
        </dd>
        <dd className="text-muted">
          {row.confirmedUnits > 0
            ? `${row.confirmedUnits} u. · total ${formatCop(row.confirmedAmount)}`
            : "Sin confirmadas"}
        </dd>
      </div>
      <div>
        <dt className="font-bold tracking-[0.06em] text-muted uppercase">Utilidad</dt>
        <dd className="mt-0.5 font-semibold tabular-nums">
          {row.realizedUnits > 0 && row.realizedMissingUnits === row.realizedUnits
            ? "Sin costo"
            : row.realizedUnits > 0
              ? formatCop(row.realizedMargin)
              : "—"}
        </dd>
        <dd className="text-muted">
          {row.realizedUnits > 0
            ? `${row.realizedUnits} u. entregada${row.realizedUnits === 1 ? "" : "s"} cobrada${row.realizedUnits === 1 ? "" : "s"}`
            : "Todavía no entra"}
        </dd>
      </div>
      <div>
        <dt className="font-bold tracking-[0.06em] text-muted uppercase">Devuelto</dt>
        <dd className="mt-0.5 font-semibold tabular-nums">{formatCop(row.returnedAmount)}</dd>
        <dd className="text-muted">
          {row.returnFreight > 0 ? `Flete ${formatCop(row.returnFreight)}` : "No entra a utilidad"}
        </dd>
      </div>
    </dl>
  );
}
