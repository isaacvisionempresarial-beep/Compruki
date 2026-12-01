"use client";

import { OrderListPhrase } from "@/components/panel/dashboard-shared";
import { formatCop } from "@/lib/format";
import type { DashboardStorePanelAccountProps } from "@/components/panel/dashboard-store-panel-account-props";

export function DashboardStorePanelAccountReturned({ storeSummary }: Pick<DashboardStorePanelAccountProps, "storeSummary">) {
  return (
    <div className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2">
      <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Devueltos</dt><dd className="mt-1 text-base font-extrabold tabular-nums">{formatCop(storeSummary.returned.amount)}</dd>
      <dd className="mt-0.5 text-[11px] leading-4 text-muted">No entra a la utilidad<OrderListPhrase numbers={storeSummary.returned.numbers} lead=":" /></dd>
    </div>
  );
}
