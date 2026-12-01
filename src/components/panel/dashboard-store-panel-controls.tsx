"use client";

import { DashboardStorePanelControlsGrid } from "@/components/panel/dashboard-store-panel-controls-grid";
import type { DashboardStorePanelControlsProps } from "@/components/panel/dashboard-store-panel-controls-props";
import { closePhrase } from "@/lib/store-order";

export function DashboardStorePanelControls(props: DashboardStorePanelControlsProps) {
  const { storePeriod, basis } = props;
  return (
    <>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda pública</p>
          <h2 id="tienda-titulo" className="mt-0.5 text-base font-bold leading-6">
            Pedidos de la tienda
          </h2>
          <p className="mt-0.5 max-w-2xl text-xs leading-5 text-muted">
            {closePhrase(storePeriod, basis)}.
            {basis === "movidos" ? " El total guardado es el del pedido, no lo cobrado ese día." : ""}
          </p>
        </div>
      </div>
      <DashboardStorePanelControlsGrid {...props} />
    </>
  );
}
