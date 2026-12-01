import Link from "next/link";
import { formatCop } from "@/lib/format";

export function ProfitabilityAnalystPanelSummary({
  ordersSummary,
}: {
  ordersSummary: {
    revenue: number;
    estimatedMargin: number;
    orderCount: number;
    missingCostLines: number;
  };
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div className="min-w-0">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">AG-04</p>
        <h2 id="ag04-rent" className="text-sm font-semibold">
          Lectura del Analista
        </h2>
        <p className="mt-0.5 text-[11px] text-muted">
          Margen de ficha + pedidos acumulados. Solo lectura; no cambia precios.{" "}
          <Link href="/panel/agentes#analista" className="font-semibold text-accent-strong">
            Tabla completa en Centro
          </Link>
          .
        </p>
      </div>
      <dl className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] sm:grid-cols-4">
        <div>
          <dt className="text-muted">Pedidos</dt>
          <dd className="font-semibold tabular-nums">{ordersSummary.orderCount}</dd>
        </div>
        <div>
          <dt className="text-muted">Margen est.</dt>
          <dd className="font-semibold tabular-nums">{formatCop(ordersSummary.estimatedMargin)}</dd>
        </div>
        <div>
          <dt className="text-muted">Total líneas</dt>
          <dd className="font-semibold tabular-nums">{formatCop(ordersSummary.revenue)}</dd>
        </div>
        <div>
          <dt className="text-muted">Sin costo</dt>
          <dd className="font-semibold tabular-nums">{ordersSummary.missingCostLines}</dd>
        </div>
      </dl>
    </div>
  );
}
