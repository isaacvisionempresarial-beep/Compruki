import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { isMissingActorColumn } from "@/server/agent-runs-query";
import type { AgentRunStatus } from "@/server/agent-runs-types";
import { agentRunInsertError } from "@/server/agent-runs-record-error";

export async function recordAgentRun(input: {
  agentId: string;
  status: AgentRunStatus;
  summary: string;
  costEstimateCop?: number;
  createdBy?: string | null;
  actorName?: string | null;
}): Promise<{ error: string | null; id: string | null }> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const actorName = input.actorName?.trim().slice(0, 120) || null;
    const row = {
      tenant_id: tenantId,
      agent_id: input.agentId,
      status: input.status,
      summary: input.summary.slice(0, 2000),
      cost_estimate_cop: Math.max(0, Math.floor(input.costEstimateCop ?? 0)),
      created_by: input.createdBy ?? null,
      ...(actorName ? { actor_name: actorName } : {}),
    };

    let { data, error } = await supabase.from("agent_runs").insert(row).select("id").single();
    if (error && actorName && isMissingActorColumn(error.message)) {
      const { actor_name: _drop, ...withoutActor } = row as typeof row & { actor_name?: string };
      ({ data, error } = await supabase.from("agent_runs").insert(withoutActor).select("id").single());
    }

    if (error || !data) {
      return { error: agentRunInsertError(error?.message ?? "No se pudo registrar la corrida."), id: null };
    }

    return { error: null, id: String(data.id) };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo registrar la corrida.",
      id: null,
    };
  }
}
