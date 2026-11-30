import type { AgentRoleDefinition } from "@/lib/agents/roles";
import type { PendingApproval } from "@/server/agent-central";

export type AgentGatewayStatus = {
  openaiConnected: boolean;
  dropiConnected: boolean;
  checkoutIndependent: true;
  message: string;
};

export type AgentConfigRow = {
  agentId: string;
  enabled: boolean;
  monthlyBudgetCop: number;
  notes: string;
};

export type AgentMonthSpend = {
  agentId: string;
  runCount: number;
  costEstimateCop: number;
};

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