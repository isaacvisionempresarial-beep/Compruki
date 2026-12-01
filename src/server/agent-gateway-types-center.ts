import type { AgentRoleDefinition } from "@/lib/agents/roles";
import type { PendingApproval } from "@/server/agent-central";
import type {
  AgentConfigRow,
  AgentGatewayStatus,
  AgentMonthSpend,
} from "@/server/agent-gateway-types-status";

export type AgentCenterView = {
  status: AgentGatewayStatus;
  roles: Array<AgentRoleDefinition & { config: AgentConfigRow | null }>;
  storeSummary: {
    publishedProducts: number;
    availableProducts: number;
    openOrders: number;
    pendingConfirmation: number;
  };
  monthSpend: {
    periodLabel: string;
    totalCostEstimateCop: number;
    totalRuns: number;
    byAgent: AgentMonthSpend[];
  };
  pendingApprovals: PendingApproval[];
  productQuestionsReady: boolean;
  followupsReady: boolean;
  recentRuns: Array<{
    id: string;
    agentId: string;
    status: string;
    summary: string;
    costEstimateCop: number;
    createdAt: string;
    actorName: string;
  }>;
};

export type AgentHomeBrief = {
  openaiConnected: boolean;
  periodLabel: string;
  monthRuns: number;
  monthCostEstimateCop: number;
};
