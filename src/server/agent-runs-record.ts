import { getPilotTenantId } from "@/server/tenant";
import { agentRunInsertError } from "@/server/agent-runs-record-error";
import { insertAgentRunRow } from "@/server/agent-runs-record-insert";
import { buildAgentRunRow, type AgentRunInput } from "@/server/agent-runs-record-row";

export async function recordAgentRun(input: AgentRunInput): Promise<{ error: string | null; id: string | null }> {
  try {
    const tenantId = await getPilotTenantId(), actorName = input.actorName?.trim().slice(0, 120) || null;
    const { data, error } = await insertAgentRunRow(buildAgentRunRow(tenantId, input, actorName), actorName);
    if (error || !data) return { error: agentRunInsertError(error?.message ?? "No se pudo registrar la corrida."), id: null };
    return { error: null, id: String(data.id) };
  } catch (error) { return { error: error instanceof Error ? error.message : "No se pudo registrar la corrida.", id: null }; }
}
