import { createAdminSupabase } from "@/lib/supabase/admin";
import type { AgentConfigRow } from "@/server/agent-gateway-types";
import { getPilotTenantId } from "@/server/tenant";

export async function loadAgentConfigs(): Promise<AgentConfigRow[]> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("agent_configs")
      .select("agent_id, enabled, monthly_budget_cop, notes")
      .eq("tenant_id", tenantId);

    if (error) {
      // Tabla aún no creada: el UI sigue con roles de diseño.
      return [];
    }

    return (data ?? []).map((row) => ({
      agentId: String(row.agent_id),
      enabled: row.enabled === true,
      monthlyBudgetCop: Number(row.monthly_budget_cop) || 0,
      notes: typeof row.notes === "string" ? row.notes : "",
    }));
  } catch {
    return [];
  }
}
