import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { isMissingActorColumn } from "@/server/agent-runs-query";
import { agentRunInsertError } from "@/server/agent-runs-record-error";
import { buildAgentRunRow, type AgentRunInput } from "@/server/agent-runs-record-row";

export async function recordAgentRun(input: AgentRunInput): Promise<{ error: string | null; id: string | null }> {
  try {
    const tenantId = await getPilotTenantId(), supabase = createAdminSupabase();
    const actorName = input.actorName?.trim().slice(0, 120) || null;
    const row = buildAgentRunRow(tenantId, input, actorName);
    let { data, error } = await supabase.from("agent_runs").insert(row).select("id").single();
    if (error && actorName && isMissingActorColumn(error.message)) {
      const { actor_name: _drop, ...withoutActor } = row as typeof row & { actor_name?: string };
      ({ data, error } = await supabase.from("agent_runs").insert(withoutActor).select("id").single());
    }
    if (error || !data) return { error: agentRunInsertError(error?.message ?? "No se pudo registrar la corrida."), id: null };
    return { error: null, id: String(data.id) };
  } catch (error) { return { error: error instanceof Error ? error.message : "No se pudo registrar la corrida.", id: null }; }
}
