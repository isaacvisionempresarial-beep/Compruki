"use client";

import { DashboardStorePanelCard } from "@/components/panel/dashboard-store-panel-card";
import type { DashboardStoreStatCard } from "@/components/panel/dashboard-store-panel-shared";

export function DashboardStorePanelCards({ storeCards }: { storeCards: DashboardStoreStatCard[] }) {
  return (
    <>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Totales</p>
          <h3 className="mt-0.5 text-sm font-semibold">Totales guardados</h3>
        </div>
        <p className="text-xs text-muted">Suma del pedido. No es cobro en el sitio.</p>
      </div>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
        {storeCards.map((card) => (
          <DashboardStorePanelCard key={card.label} card={card} />
        ))}
      </ul>
    </>
  );
}
