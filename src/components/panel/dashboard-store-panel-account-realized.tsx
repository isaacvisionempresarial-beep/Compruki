"use client";

import { OrderListPhrase } from "@/components/panel/dashboard-shared";
import { formatCop } from "@/lib/format";
import type { DashboardStoreSummary } from "@/components/panel/dashboard-store-panel-shared";

export function DashboardStorePanelAccountRealized({
  storeSummary,
  canManageOrderMoney,
}: {
  storeSummary: DashboardStoreSummary;
  canManageOrderMoney: boolean;
}) {
  return (
    <div className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2">
      <dt className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Utilidad realizada</dt>
      <dd className="mt-1 text-base font-extrabold tabular-nums">{formatCop(storeSummary.realized.amount)}</dd>
      <dd className="mt-0.5 text-[11px] leading-4 text-muted">
        Entregados y cobrados
        <OrderListPhrase numbers={storeSummary.realized.numbers} lead=":" />
      </dd>
      {storeSummary.realized.missingNumbers.length > 0 ||
      storeSummary.returnFreight > 0 ||
      storeSummary.collectionCost > 0 ? (
        <dd className="mt-0.5 space-y-0.5 text-[11px] leading-4 text-muted">
          {storeSummary.realized.missingNumbers.length > 0 ? (
            <span className="block">
              Cobrado sin costo{canManageOrderMoney ? "" : " · propietario"}
              <OrderListPhrase numbers={storeSummary.realized.missingNumbers} lead=":" />
            </span>
          ) : null}
          {storeSummary.returnFreight > 0 ? (
            <span className="block">
              Flete devolución {formatCop(storeSummary.returnFreight)}
              <OrderListPhrase numbers={storeSummary.returnFreightNumbers} lead="de" />
            </span>
          ) : null}
          {storeSummary.collectionCost > 0 ? (
            <span className="block">
              Recaudo real {formatCop(storeSummary.collectionCost)}
              <OrderListPhrase numbers={storeSummary.collectionCostNumbers} lead="de" />
            </span>
          ) : null}
        </dd>
      ) : null}
    </div>
  );
}
