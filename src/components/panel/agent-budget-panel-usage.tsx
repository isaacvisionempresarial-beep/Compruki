import { formatCop } from "@/lib/format";

export function AgentBudgetPanelUsage({
  periodLabel,
  totalRuns,
  totalCostEstimateCop,
}: {
  periodLabel: string;
  totalRuns: number;
  totalCostEstimateCop: number;
}) {
  return (
    <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Uso</p>
      <h3 className="mt-0.5 text-sm font-semibold">Uso en {periodLabel}</h3>
      <dl className="mt-2 grid gap-3 sm:grid-cols-2">
        <div>
          <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Corridas</dt>
          <dd className="mt-0.5 text-xl font-extrabold tracking-tight">{totalRuns}</dd>
        </div>
        <div>
          <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Costo estimado</dt>
          <dd className="mt-0.5 text-xl font-extrabold tracking-tight">{formatCop(totalCostEstimateCop)}</dd>
        </div>
      </dl>
    </div>
  );
}