"use client";

import type { AgentPendingSummary } from "@/components/panel/dashboard-shared";
import { DashboardAgentPendingPanelList } from "@/components/panel/dashboard-agent-pending-panel-list";
import { DashboardAgentPendingPanelNav } from "@/components/panel/dashboard-agent-pending-panel-nav";
import { DashboardAgentPendingPanelSummary } from "@/components/panel/dashboard-agent-pending-panel-summary";

export function DashboardAgentPendingPanel({ agentPendingSummary, canApproveCatalog }: {
  agentPendingSummary: AgentPendingSummary;
  canApproveCatalog: boolean;
}) {
  if (agentPendingSummary.total <= 0) return null;
  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2.5 sm:px-4" aria-labelledby="pendientes-agentes-home">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <DashboardAgentPendingPanelSummary agentPendingSummary={agentPendingSummary} canApproveCatalog={canApproveCatalog} />
        <DashboardAgentPendingPanelNav agentPendingSummary={agentPendingSummary} />
      </div>
      <DashboardAgentPendingPanelList preview={agentPendingSummary.preview} />
    </section>
  );
}