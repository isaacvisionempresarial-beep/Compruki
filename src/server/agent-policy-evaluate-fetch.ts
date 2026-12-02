import { createAdminSupabase } from "@/lib/supabase/admin";
import { monthStartIso } from "@/server/agent-policy-types";

export async function fetchAgentPolicyRows(tenantId: string, agentId: string) {
  const supabase = createAdminSupabase();
  const [{ data: config, error: configError }, { data: runs, error: runsError }] = await Promise.all([
    supabase.from("agent_configs").select("enabled, monthly_budget_cop")
      .eq("tenant_id", tenantId).eq("agent_id", agentId).maybeSingle(),
    supabase.from("agent_runs").select("cost_estimate_cop")
      .eq("tenant_id", tenantId).eq("agent_id", agentId).gte("created_at", monthStartIso()),
  ]);
  return { config, configError, runs, runsError };
}
