import type { AgentConfigRow } from "@/server/agent-gateway";

export type AgentBudgetRoleCard = {
  id: string;
  name: string;
  job: string;
  config: AgentConfigRow | null;
};