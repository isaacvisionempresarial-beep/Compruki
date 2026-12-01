"use client";

import { DashboardHeaderNav } from "@/components/panel/dashboard-header-nav";
import type { AgentPendingSummary } from "@/components/panel/dashboard-shared";
import type { OpsSnapshot } from "@/server/ops-snapshot";

export function DashboardHeader({
  greetingName,
  canManageOrderMoney,
  orderWorkYours,
  canOpenInbox,
  ops,
  agentPendingSummary,
  agentPendingCount,
  syncWorkCount,
}: {
  greetingName: string;
  canManageOrderMoney: boolean;
  orderWorkYours: number;
  canOpenInbox: boolean;
  ops: OpsSnapshot | null;
  agentPendingSummary: AgentPendingSummary | null;
  agentPendingCount: number;
  syncWorkCount: number;
}) {
  return (
    <header className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-3 sm:px-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Panel</p>
          <h1 className="mt-0.5 text-xl leading-6 font-extrabold tracking-tight sm:text-[22px]">Hola {greetingName}</h1>
          <p className="mt-0.5 text-sm text-muted">
            Atiende la cola, revisa cifras y cuentas de la tienda.
            {canManageOrderMoney ? "" : " Flete, costo y cobro los guarda el propietario."}
          </p>
        </div>
        <div className="flex min-w-0 flex-nowrap items-center gap-2 overflow-x-auto pb-0.5">
          <DashboardHeaderNav
            orderWorkYours={orderWorkYours}
            canOpenInbox={canOpenInbox}
            ops={ops}
            agentPendingSummary={agentPendingSummary}
            agentPendingCount={agentPendingCount}
            syncWorkCount={syncWorkCount}
          />
        </div>
      </div>
    </header>
  );
}
