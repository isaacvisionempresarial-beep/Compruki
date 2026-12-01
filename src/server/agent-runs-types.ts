/** `awaiting_approval` queda en el enum de BD por compatibilidad; el piloto no crea ni lista esas corridas. */
export type AgentRunStatus = "queued" | "running" | "succeeded" | "failed" | "cancelled" | "awaiting_approval";

export type AgentRunExportRow = {
  id: string;
  agentId: string;
  status: string;
  summary: string;
  costEstimateCop: number;
  createdAt: string;
  createdBy: string;
  actorName: string;
};

export type RunRow = {
  id: string;
  agent_id: string;
  status: string;
  summary: string | null;
  cost_estimate_cop: number | null;
  created_at: string;
  created_by: string | null;
  actor_name?: string | null;
};