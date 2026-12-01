"use client";

import type { ReactNode } from "react";
import { CloseBasisControl, PeriodControl } from "@/components/panel/period-control";
import type { DashboardStorePanelControlsProps } from "@/components/panel/dashboard-store-panel-controls-props";

function Cell({ title, hint, children }: { title: string; hint: string; children: ReactNode }) {
  return <div className="min-w-0"><div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2"><p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{title}</p><p className="text-[11px] leading-4 text-muted">{hint}</p></div>{children}</div>;
}

export function DashboardStorePanelControlsGrid({ storePeriod, basis, onPeriodChange, onBasisChange }: DashboardStorePanelControlsProps) {
  return (
    <div className="elevate-1 mt-2 grid gap-3 rounded-[14px] border border-line bg-card px-3 py-2.5 sm:grid-cols-2 sm:items-center sm:gap-x-5">
      <Cell title="Fecha" hint="Creados o movidos.">
        <CloseBasisControl basis={basis} onChange={onBasisChange} name="base-tienda" wide />
      </Cell>
      <Cell title="Período" hint="No recorta Por atender ni cobra.">
        <PeriodControl period={storePeriod} onChange={onPeriodChange} name="periodo-tienda" legend="Período de los pedidos de la tienda" wide />
      </Cell>
    </div>
  );
}
