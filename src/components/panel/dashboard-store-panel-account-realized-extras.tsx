"use client";

import { OrderListPhrase } from "@/components/panel/dashboard-shared";
import { formatCop } from "@/lib/format";
import type { DashboardStoreSummary } from "@/components/panel/dashboard-store-panel-shared";

export function DashboardStorePanelAccountRealizedExtras({
  storeSummary,
  canManageOrderMoney,
}: {
  storeSummary: DashboardStoreSummary;
  canManageOrderMoney: boolean;
}) {
  return (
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
  );
}
