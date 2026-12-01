"use client";

import Link from "next/link";
import { syncSectionHref } from "@/lib/store-order";
import type { AgentPendingSummary } from "@/components/panel/dashboard-shared";
import type { OpsSnapshot } from "@/server/ops-snapshot";

export function DashboardHeaderNav({
  orderWorkYours,
  canOpenInbox,
  ops,
  agentPendingSummary,
  agentPendingCount,
  syncWorkCount,
}: {
  orderWorkYours: number;
  canOpenInbox: boolean;
  ops: OpsSnapshot | null;
  agentPendingSummary: AgentPendingSummary | null;
  agentPendingCount: number;
  syncWorkCount: number;
}) {
  return (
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
  );
}
