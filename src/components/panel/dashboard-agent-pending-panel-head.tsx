"use client";

import type { AgentPendingSummary } from "@/components/panel/dashboard-shared";
import { DashboardAgentPendingPanelNav } from "@/components/panel/dashboard-agent-pending-panel-nav";
import { DashboardAgentPendingPanelSummary } from "@/components/panel/dashboard-agent-pending-panel-summary";

export function DashboardAgentPendingPanelHead({ agentPendingSummary, canApproveCatalog }: { agentPendingSummary: AgentPendingSummary; canApproveCatalog: boolean }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <DashboardAgentPendingPanelSummary agentPendingSummary={agentPendingSummary} canApproveCatalog={canApproveCatalog} />
      <DashboardAgentPendingPanelNav agentPendingSummary={agentPendingSummary} />
    </div>
  );
}
