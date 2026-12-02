import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import type { SaveAgentConfigState } from "@/server/agent-config-actions-ids";
import { agentConfigRow, agentConfigSaveError, type AgentConfigInput } from "@/server/agent-config-actions-upsert-row";
export async function upsertAgentConfig(input: AgentConfigInput): Promise<SaveAgentConfigState | null> {
  try {
    const tenantId = await getPilotTenantId(); const supabase = createAdminSupabase();
    const { error } = await supabase.from("agent_configs").upsert(agentConfigRow(tenantId, input), { onConflict: "tenant_id,agent_id" });
    if (error) return { error: agentConfigSaveError(error.message), message: null };
  } catch (error) { return { error: error instanceof Error ? error.message : "No se pudo guardar la configuración.", message: null }; }
  return null;
}
