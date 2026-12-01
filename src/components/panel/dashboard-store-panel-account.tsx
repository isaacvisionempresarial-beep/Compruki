"use client";

import { DashboardStorePanelAccountMargin } from "@/components/panel/dashboard-store-panel-account-margin";
import { DashboardStorePanelAccountRealized } from "@/components/panel/dashboard-store-panel-account-realized";
import { DashboardStorePanelAccountReturned } from "@/components/panel/dashboard-store-panel-account-returned";
import type { DashboardStorePanelAccountProps } from "@/components/panel/dashboard-store-panel-account-props";

export function DashboardStorePanelAccount({ storeSummary, canManageOrderMoney }: DashboardStorePanelAccountProps) {
  return (
    <>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-2">
        <div><p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cuenta</p><h3 className="mt-0.5 text-sm font-semibold">La cuenta</h3></div><p className="text-xs text-muted">Estimado ≠ utilidad ≠ cobro del sitio.</p>
      </div>
      <dl className="mt-2 grid gap-2 sm:grid-cols-3">
        <DashboardStorePanelAccountMargin storeSummary={storeSummary} canManageOrderMoney={canManageOrderMoney} />
        <DashboardStorePanelAccountRealized storeSummary={storeSummary} canManageOrderMoney={canManageOrderMoney} />
        <DashboardStorePanelAccountReturned storeSummary={storeSummary} />
      </dl>
    </>
  );
}
