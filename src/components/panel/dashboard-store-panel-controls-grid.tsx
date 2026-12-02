"use client";

import { CloseBasisControl, PeriodControl } from "@/components/panel/period-control";
import { DashboardStorePanelControlsCell as Cell } from "@/components/panel/dashboard-store-panel-controls-cell";
import type { DashboardStorePanelControlsProps } from "@/components/panel/dashboard-store-panel-controls-props";

export function DashboardStorePanelControlsGrid({ storePeriod, basis, onPeriodChange, onBasisChange }: DashboardStorePanelControlsProps) {
  return (
    <div className="elevate-1 mt-2 grid gap-3 rounded-[14px] border border-line bg-card px-3 py-2.5 sm:grid-cols-2 sm:items-center sm:gap-x-5">
      <Cell title="Fecha" hint="Creados o movidos."><CloseBasisControl basis={basis} onChange={onBasisChange} name="base-tienda" wide /></Cell>
      <Cell title="Período" hint="No recorta Por atender ni cobra."><PeriodControl period={storePeriod} onChange={onPeriodChange} name="periodo-tienda" legend="Período de los pedidos de la tienda" wide /></Cell>
    </div>
  );
}
