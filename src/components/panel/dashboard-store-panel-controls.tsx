"use client";

import { CloseBasisControl, PeriodControl } from "@/components/panel/period-control";
import { type Period } from "@/lib/demo-data";
import { closePhrase, type CloseBasis } from "@/lib/store-order";

export function DashboardStorePanelControls({
  storePeriod,
  basis,
  onPeriodChange,
  onBasisChange,
}: {
  storePeriod: Period;
  basis: CloseBasis;
  onPeriodChange: (period: Period) => void;
  onBasisChange: (basis: CloseBasis) => void;
}) {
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
    </>
  );
}