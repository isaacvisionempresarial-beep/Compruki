import type { AgentPendingSummary } from "@/components/panel/dashboard-shared";
import type { OpsSnapshot } from "@/server/ops-snapshot";

export type DashboardHeaderProps = {
  greetingName: string;
  canManageOrderMoney: boolean;
  orderWorkYours: number;
  canOpenInbox: boolean;
  ops: OpsSnapshot | null;
  agentPendingSummary: AgentPendingSummary | null;
  agentPendingCount: number;
  syncWorkCount: number;
};
