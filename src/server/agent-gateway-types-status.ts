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
