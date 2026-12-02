import { PeriodControl } from "@/components/panel/period-control";
import { type Period } from "@/lib/demo-data";

export function ProfitabilityFiltersPeriod({ storePeriod, onPeriodChange }: { storePeriod: Period; onPeriodChange: (period: Period) => void }) {
  return (
    <div className="flex min-w-0 flex-col">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Período</p>
      <p className="mt-0.5 text-xs leading-5 text-muted">Solo cambia las cifras de esta página. No cobra ni cambia pedidos.</p>
      <div className="mt-3 sm:mt-auto sm:pt-3"><PeriodControl period={storePeriod} onChange={onPeriodChange} name="periodo-resultados" legend="Período de los resultados por producto" wide /></div>
    </div>
  );
}
