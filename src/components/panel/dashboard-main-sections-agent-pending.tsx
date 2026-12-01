import { DashboardAgentPendingPanel } from "@/components/panel/dashboard-agent-pending-panel";
import type { AgentPendingSummary } from "@/components/panel/dashboard-shared";

export function DashboardMainSectionsAgentPending({
  agentPendingSummary,
  canApproveCatalog,
}: {
  agentPendingSummary: AgentPendingSummary;
  canApproveCatalog: boolean;
}) {
  return (
    <DashboardAgentPendingPanel agentPendingSummary={agentPendingSummary} canApproveCatalog={canApproveCatalog} />
  );
}