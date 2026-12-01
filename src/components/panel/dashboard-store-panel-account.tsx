"use client";

import { OrderListPhrase } from "@/components/panel/dashboard-shared";
import { DashboardStorePanelAccountRealized } from "@/components/panel/dashboard-store-panel-account-realized";
import { formatCop } from "@/lib/format";
import type { DashboardStoreSummary } from "@/components/panel/dashboard-store-panel-shared";

export function DashboardStorePanelAccount({
  storeSummary,
  canManageOrderMoney,
}: {
  storeSummary: DashboardStoreSummary;
  canManageOrderMoney: boolean;
}) {
  return (
    <>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cuenta</p>
          <h3 className="mt-0.5 text-sm font-semibold">La cuenta</h3>
        </div>
        <p className="text-xs text-muted">Estimado ≠ utilidad ≠ cobro del sitio.</p>
      </div>
      <dl className="mt-2 grid gap-2 sm:grid-cols-3">
        <div className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2">
          <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Margen estimado</dt>
          <dd className="mt-1 text-base font-extrabold tabular-nums">{formatCop(storeSummary.estimatedMargin.amount)}</dd>
          <dd className="mt-0.5 text-[11px] leading-4 text-muted">
            Confirmados
            <OrderListPhrase numbers={storeSummary.estimatedMargin.numbers} lead=":" />
          </dd>
          {storeSummary.estimatedMargin.missingNumbers.length > 0 ? (
            <dd className="mt-0.5 text-[11px] leading-4 text-muted">
              Sin costo{canManageOrderMoney ? "" : " · propietario"}
              <OrderListPhrase numbers={storeSummary.estimatedMargin.missingNumbers} lead=":" />
            </dd>
          ) : null}
        </div>
        <DashboardStorePanelAccountRealized
          storeSummary={storeSummary}
          canManageOrderMoney={canManageOrderMoney}
        />
        <div className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2">
          <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Devueltos</dt>
          <dd className="mt-1 text-base font-extrabold tabular-nums">{formatCop(storeSummary.returned.amount)}</dd>
          <dd className="mt-0.5 text-[11px] leading-4 text-muted">
            No entra a la utilidad
            <OrderListPhrase numbers={storeSummary.returned.numbers} lead=":" />
          </dd>
        </div>
      </dl>
    </>
  );
}
