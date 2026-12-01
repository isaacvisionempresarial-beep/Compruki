import type { AgentPendingSummary } from "@/components/panel/dashboard-shared";
import type { OpsSnapshot } from "@/server/ops-snapshot";

export type DashboardHeaderNavLinksProps = {
  canOpenInbox: boolean;
  ops: OpsSnapshot | null;
  agentPendingSummary: AgentPendingSummary | null;
  agentPendingCount: number;
  syncWorkCount: number;
};