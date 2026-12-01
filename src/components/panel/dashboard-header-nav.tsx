"use client";

import Link from "next/link";
import { DashboardHeaderNavLinks } from "@/components/panel/dashboard-header-nav-links";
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
      <DashboardHeaderNavLinks
        canOpenInbox={canOpenInbox}
        ops={ops}
        agentPendingSummary={agentPendingSummary}
        agentPendingCount={agentPendingCount}
        syncWorkCount={syncWorkCount}
      />
    </nav>
  );
}
