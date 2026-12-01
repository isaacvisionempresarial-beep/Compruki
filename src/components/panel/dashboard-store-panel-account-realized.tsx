"use client";

import { OrderListPhrase } from "@/components/panel/dashboard-shared";
import { formatCop } from "@/lib/format";
import { DashboardStorePanelAccountRealizedExtras } from "@/components/panel/dashboard-store-panel-account-realized-extras";
import type { DashboardStoreSummary } from "@/components/panel/dashboard-store-panel-shared";

export function DashboardStorePanelAccountRealized({ storeSummary, canManageOrderMoney }: {
  storeSummary: DashboardStoreSummary; canManageOrderMoney: boolean;
}) {
  return (
    <div className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2">
      <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Utilidad realizada</dt>
      <dd className="mt-1 text-base font-extrabold tabular-nums">{formatCop(storeSummary.realized.amount)}</dd>
      <dd className="mt-0.5 text-[11px] leading-4 text-muted">
        Entregados y cobrados
        <OrderListPhrase numbers={storeSummary.realized.numbers} lead=":" />
      </dd>
      {storeSummary.realized.missingNumbers.length > 0 || storeSummary.returnFreight > 0 || storeSummary.collectionCost > 0 ? (
        <DashboardStorePanelAccountRealizedExtras storeSummary={storeSummary} canManageOrderMoney={canManageOrderMoney} />
      ) : null}
    </div>
  );
}
