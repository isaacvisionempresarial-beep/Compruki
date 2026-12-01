"use client";

import { CloseBasisControl, PeriodControl } from "@/components/panel/period-control";
import type { DashboardStorePanelControlsProps } from "@/components/panel/dashboard-store-panel-controls-props";

export function DashboardStorePanelControlsGrid({
  storePeriod,
  basis,
  onPeriodChange,
  onBasisChange,
}: DashboardStorePanelControlsProps) {
  return (
    <div className="elevate-1 mt-2 grid gap-3 rounded-[14px] border border-line bg-card px-3 py-2.5 sm:grid-cols-2 sm:items-center sm:gap-x-5">
      <div className="min-w-0">
        <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Fecha</p>
          <p className="text-[11px] leading-4 text-muted">Creados o movidos.</p>
        </div>
        <CloseBasisControl basis={basis} onChange={onBasisChange} name="base-tienda" wide />
      </div>
      <div className="min-w-0">
        <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Período</p>
          <p className="text-[11px] leading-4 text-muted">No recorta Por atender ni cobra.</p>
        </div>
        <PeriodControl
          period={storePeriod}
          onChange={onPeriodChange}
          name="periodo-tienda"
          legend="Período de los pedidos de la tienda"
          wide
        />
      </div>
    </div>
  );
}
