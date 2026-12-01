"use client";

import { DashboardEntradasPanelList } from "@/components/panel/dashboard-entradas-panel-list";
import type { DashboardEntradasPanelProps } from "@/components/panel/dashboard-entradas-panel-props";

export function DashboardEntradasPanel({
  orderWorkYours,
  orderWorkOwnerMoney,
  syncWorkCount,
  canManageOrderMoney,
}: DashboardEntradasPanelProps) {
  return (
    <section className="mt-4" aria-labelledby="entradas">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Entradas</p>
          <h2 id="entradas" className="mt-0.5 text-base font-bold">Dónde se trabaja</h2>
        </div>
        <p className="text-xs text-muted">No cambian con el período.</p>
      </div>
      <DashboardEntradasPanelList
        orderWorkYours={orderWorkYours}
        orderWorkOwnerMoney={orderWorkOwnerMoney}
        syncWorkCount={syncWorkCount}
        canManageOrderMoney={canManageOrderMoney}
      />
    </section>
  );
}