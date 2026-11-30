"use client";

import Link from "next/link";
import { syncSectionHref } from "@/lib/store-order";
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
          <nav aria-label="Accesos" className="flex shrink-0 items-center gap-2">
            <Link
              href="/panel/pedidos#por-atender"
              className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-3.5 text-sm font-semibold whitespace-nowrap text-on-dark hover:bg-primary-soft"
            >
              Atender
              {orderWorkYours > 0 ? (
                <span className="ml-2 rounded-[8px] bg-on-dark/15 px-1.5 py-0.5 text-xs font-bold tabular-nums">{orderWorkYours}</span>
              ) : null}
            </Link>
            {canOpenInbox ? (
              <Link
                href="/panel/inbox"
                className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold whitespace-nowrap text-ink hover:bg-subtle"
              >
                Inbox
                {ops && ops.unread > 0 ? (
                  <span className="ml-2 rounded-[8px] bg-coral/15 px-1.5 py-0.5 text-xs font-bold text-coral tabular-nums">
                    {ops.unread}
                  </span>
                ) : null}
              </Link>
            ) : null}
            <Link
              href="/panel/clientes"
              className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold whitespace-nowrap text-ink hover:bg-subtle"
            >
              CRM
              {ops && ops.overdueFollowups > 0 ? (
                <span className="ml-2 rounded-[8px] bg-coral/15 px-1.5 py-0.5 text-xs font-bold text-coral tabular-nums">
                  {ops.overdueFollowups}
                </span>
              ) : agentPendingSummary && agentPendingSummary.seguimientos > 0 ? (
                <span className="ml-2 rounded-[8px] bg-accent-tint px-1.5 py-0.5 text-xs font-bold text-accent-strong tabular-nums">
                  {agentPendingSummary.seguimientos}
                </span>
              ) : null}
            </Link>
            <Link
              href="/panel/catalogo"
              className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold whitespace-nowrap text-ink hover:bg-subtle"
            >
              Catálogo
            </Link>
            {agentPendingCount > 0 ? (
              <Link
                href="/panel/agentes#pendientes-humanos"
                className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold whitespace-nowrap text-ink hover:bg-subtle"
              >
                Agentes
                <span className="ml-2 rounded-[8px] bg-coral/15 px-1.5 py-0.5 text-xs font-bold text-coral tabular-nums">{agentPendingCount}</span>
              </Link>
            ) : null}
            {syncWorkCount > 0 ? (
              <Link
                href={syncSectionHref("sync-crear")}
                className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold whitespace-nowrap text-ink hover:bg-subtle"
              >
                Sync
                <span className="ml-2 rounded-[8px] bg-accent-tint px-1.5 py-0.5 text-xs font-bold text-accent-strong tabular-nums">{syncWorkCount}</span>
              </Link>
            ) : null}
          </nav>
        </div>
      </div>
    </header>
  );
}