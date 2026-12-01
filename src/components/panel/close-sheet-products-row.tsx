import { formatCop } from "@/lib/format";
import { STATUS_LABEL } from "@/lib/demo-data";
import {
  resultDriftNote,
  resultsByProduct,
  type CostGuide,
  type PriceGuide,
  type StoreOrder,
} from "@/lib/store-order";

type ProductResultRow = ReturnType<typeof resultsByProduct>[number];

export function CloseSheetProductsRow({
  row,
  orders,
  priceGuides,
  costGuides,
}: {
  row: ProductResultRow;
  orders: StoreOrder[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
}) {
  const sources = row.sources
    .map((source) => `${source.number} ${STATUS_LABEL[source.status]}`)
    .join(" · ");
  const drift = resultDriftNote(orders, row.sku, priceGuides, costGuides);

  return (
    <li className="rounded-[12px] border border-line bg-canvas px-3 py-2.5">
      <p className="text-sm font-semibold">{row.title}</p>
      <p className="mt-0.5 text-xs text-muted">{row.sku}</p>
      {sources ? <p className="mt-1 text-xs text-muted">{sources}</p> : null}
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
      {drift ? <p className="mt-2 text-xs leading-5 text-warning">{drift}</p> : null}
    </li>
  );
}
