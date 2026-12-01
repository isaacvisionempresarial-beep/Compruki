import type { AgentRunStatus } from "@/server/agent-runs-types";

export type AgentRunInput = {
  agentId: string; status: AgentRunStatus; summary: string; costEstimateCop?: number; createdBy?: string | null; actorName?: string | null;
};

export function buildAgentRunRow(tenantId: string, input: AgentRunInput, actorName: string | null) {
  return {
    tenant_id: tenantId, agent_id: input.agentId, status: input.status, summary: input.summary.slice(0, 2000),
    cost_estimate_cop: Math.max(0, Math.floor(input.costEstimateCop ?? 0)), created_by: input.createdBy ?? null, ...(actorName ? { actor_name: actorName } : {}),
  };
}
