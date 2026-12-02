"use client";

import type { AgentPendingSummary } from "@/components/panel/dashboard-shared";
import { DashboardAgentPendingPanelHead } from "@/components/panel/dashboard-agent-pending-panel-head";
import { DashboardAgentPendingPanelList } from "@/components/panel/dashboard-agent-pending-panel-list";

export function DashboardAgentPendingPanel({ agentPendingSummary, canApproveCatalog }: { agentPendingSummary: AgentPendingSummary; canApproveCatalog: boolean; }) {
  if (agentPendingSummary.total <= 0) return null;
  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2.5 sm:px-4" aria-labelledby="pendientes-agentes-home">
      <DashboardAgentPendingPanelHead agentPendingSummary={agentPendingSummary} canApproveCatalog={canApproveCatalog} />
      <DashboardAgentPendingPanelList preview={agentPendingSummary.preview} />
    </section>
  );
}
