import { OrderListPhrase } from "@/components/panel/dashboard-shared";
import { formatCop } from "@/lib/format";
import type { DashboardStoreSummary } from "@/components/panel/dashboard-store-panel-shared";

export function DashboardStorePanelAccountMargin({
  storeSummary,
  canManageOrderMoney,
}: {
  storeSummary: DashboardStoreSummary;
  canManageOrderMoney: boolean;
}) {
  return (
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
  );
}