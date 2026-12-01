import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import type { SaveAgentConfigState } from "@/server/agent-config-actions-ids";

type AgentConfigInput = { agentId: string; enabled: boolean; monthlyBudgetCop: number; notes: string };

export async function upsertAgentConfig(input: AgentConfigInput): Promise<SaveAgentConfigState | null> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const defaultNotes = input.enabled
      ? "Piloto: OpenAI si responde; si no, reglas o plantilla local."
      : "Apagado. OpenAI no se usa en este rol.";
    const { error } = await supabase.from("agent_configs").upsert(
      {
        tenant_id: tenantId, agent_id: input.agentId,
        enabled: input.enabled, monthly_budget_cop: input.monthlyBudgetCop,
        notes: input.notes || defaultNotes,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "tenant_id,agent_id" },
    );

    if (error) {
      const missing = error.message.includes("schema cache") || error.message.includes("does not exist");
      return { error: missing ? "Falta la tabla agent_configs. Ejecuta supabase/migrations/004_agents.sql." : error.message, message: null };
    }
  } catch (error) {
    return { error: error instanceof Error ? error.message : "No se pudo guardar la configuración.", message: null };
  }
  return null;
}
