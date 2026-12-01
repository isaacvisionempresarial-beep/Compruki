"use client";

import { DashboardStorePanelAccount } from "@/components/panel/dashboard-store-panel-account";
import { DashboardStorePanelCards } from "@/components/panel/dashboard-store-panel-cards";
import { DashboardStorePanelControls } from "@/components/panel/dashboard-store-panel-controls";
import type { DashboardStoreStatCard, DashboardStoreSummary } from "@/components/panel/dashboard-store-panel-shared";
import { type Period } from "@/lib/demo-data";
import { type CloseBasis } from "@/lib/store-order";

export function DashboardStorePanel({
  storePeriod,
  basis,
  onPeriodChange,
  onBasisChange,
  storeCards,
  storeSummary,
  periodShift,
  canManageOrderMoney,
}: {
  storePeriod: Period;
  basis: CloseBasis;
  onPeriodChange: (period: Period) => void;
  onBasisChange: (basis: CloseBasis) => void;
  storeCards: DashboardStoreStatCard[];
  storeSummary: DashboardStoreSummary;
  periodShift: string | null;
  canManageOrderMoney: boolean;
}) {
  return (
    <section className="mt-4" aria-labelledby="tienda-titulo">
      <DashboardStorePanelControls
        storePeriod={storePeriod}
        basis={basis}
        onPeriodChange={onPeriodChange}
        onBasisChange={onBasisChange}
      />
      <DashboardStorePanelCards storeCards={storeCards} />
      <DashboardStorePanelAccount storeSummary={storeSummary} canManageOrderMoney={canManageOrderMoney} />
      {periodShift ? <p className="mt-2 text-sm leading-5">{periodShift}</p> : null}
    </section>
  );
}