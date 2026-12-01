import type { AgentCenterView } from "@/server/agent-gateway";

export type AgentsScreenHeaderProps = {
  status: AgentCenterView["status"];
  roleLabel: string;
  canApproveCatalog: boolean;
  policyError?: { agentId: string | null; message: string } | null;
};