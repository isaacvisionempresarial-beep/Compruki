import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import type { AgentCenterView, AgentMonthSpend } from "@/server/agent-gateway-types";
import { foldMonthSpend } from "@/server/agent-gateway-spend-month-fold";

function monthStartIso() {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString();
}

export async function loadMonthSpend(): Promise<AgentCenterView["monthSpend"]> {
  const periodLabel = new Date().toLocaleDateString("es-CO", { month: "long", year: "numeric" });
  const empty = { periodLabel, totalCostEstimateCop: 0, totalRuns: 0, byAgent: [] as AgentMonthSpend[] };
  try {
    const { data, error } = await createAdminSupabase().from("agent_runs").select("agent_id, cost_estimate_cop")
      .eq("tenant_id", await getPilotTenantId()).gte("created_at", monthStartIso());
    if (error || !data) return empty;
    return foldMonthSpend(periodLabel, data);
  } catch { return empty; }
}
