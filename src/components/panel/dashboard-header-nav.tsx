"use client";

import { DashboardHeaderNavAttend } from "@/components/panel/dashboard-header-nav-attend";
import { DashboardHeaderNavLinks } from "@/components/panel/dashboard-header-nav-links";
import type { AgentPendingSummary } from "@/components/panel/dashboard-shared";
import type { OpsSnapshot } from "@/server/ops-snapshot";

export function DashboardHeaderNav({ orderWorkYours, canOpenInbox, ops, agentPendingSummary, agentPendingCount, syncWorkCount }: { orderWorkYours: number; canOpenInbox: boolean; ops: OpsSnapshot | null; agentPendingSummary: AgentPendingSummary | null; agentPendingCount: number; syncWorkCount: number }) {
  return (
    <nav aria-label="Accesos" className="flex shrink-0 items-center gap-2">
      <DashboardHeaderNavAttend orderWorkYours={orderWorkYours} />
      <DashboardHeaderNavLinks canOpenInbox={canOpenInbox} ops={ops} agentPendingSummary={agentPendingSummary} agentPendingCount={agentPendingCount} syncWorkCount={syncWorkCount} />
    </nav>
  );
}
