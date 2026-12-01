import Link from "next/link";
import { formatCop } from "@/lib/format";

export function ProfitabilityAnalystPanelSummary({ ordersSummary }: {
  ordersSummary: { revenue: number; estimatedMargin: number; orderCount: number; missingCostLines: number };
}) {
  const stats: [string, string | number][] = [
    ["Pedidos", ordersSummary.orderCount],
    ["Margen est.", formatCop(ordersSummary.estimatedMargin)],
    ["Total líneas", formatCop(ordersSummary.revenue)],
    ["Sin costo", ordersSummary.missingCostLines],
  ];
  return (
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div className="min-w-0">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">AG-04</p>
        <h2 id="ag04-rent" className="text-sm font-semibold">Lectura del Analista</h2>
        <p className="mt-0.5 text-[11px] text-muted">
          Margen de ficha + pedidos acumulados. Solo lectura; no cambia precios.{" "}
          <Link href="/panel/agentes#analista" className="font-semibold text-accent-strong">Tabla completa en Centro</Link>
          .
        </p>
      </div>
      <dl className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] sm:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label}>
            <dt className="text-muted">{label}</dt>
            <dd className="font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
