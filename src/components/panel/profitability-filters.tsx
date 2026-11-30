"use client";

import { CloseBasisControl, PeriodControl } from "@/components/panel/period-control";
import { type Period } from "@/lib/demo-data";
import { type CloseBasis } from "@/lib/store-order";

export function ProfitabilityFilters({
  basis,
  storePeriod,
  onBasisChange,
  onPeriodChange,
}: {
  basis: CloseBasis;
  storePeriod: Period;
  onBasisChange: (basis: CloseBasis) => void;
  onPeriodChange: (period: Period) => void;
}) {
  return (
    <div className="elevate-1 mt-3 grid items-stretch gap-4 rounded-[14px] border border-line bg-card px-3 py-3 sm:grid-cols-2 sm:gap-x-6">
      <div className="flex min-w-0 flex-col">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Fecha</p>
        <p className="mt-0.5 text-xs leading-5 text-muted">
          Creados mira cuándo entró el pedido. Movidos incluye uno viejo si cambió en el período.
        </p>
        <div className="mt-3 sm:mt-auto sm:pt-3">
          <CloseBasisControl basis={basis} onChange={onBasisChange} name="base-resultados" wide />
        </div>
      </div>
      <div className="flex min-w-0 flex-col">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Período</p>
        <p className="mt-0.5 text-xs leading-5 text-muted">
          Solo cambia las cifras de esta página. No cobra ni cambia pedidos.
        </p>
        <div className="mt-3 sm:mt-auto sm:pt-3">
          <PeriodControl
            period={storePeriod}
            onChange={onPeriodChange}
            name="periodo-resultados"
            legend="Período de los resultados por producto"
            wide
          />
        </div>
      </div>
    </div>
  );
}