import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import type { AgentCenterView, AgentMonthSpend } from "@/server/agent-gateway-types";

function monthStartIso() {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString();
}

export async function loadRecentRuns() {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const first = await supabase
      .from("agent_runs")
      .select("id, agent_id, status, summary, cost_estimate_cop, created_at, actor_name")
      .eq("tenant_id", tenantId)
      .order("created_at", { ascending: false })
      .limit(8);

    const loaded =
      first.error && first.error.message.includes("actor_name")
        ? await supabase
            .from("agent_runs")
            .select("id, agent_id, status, summary, cost_estimate_cop, created_at")
            .eq("tenant_id", tenantId)
            .order("created_at", { ascending: false })
            .limit(8)
        : first;

    if (loaded.error || !loaded.data) return [];

    return loaded.data.map((row) => ({
      id: String(row.id),
      agentId: String(row.agent_id),
      status: String(row.status),
      summary: typeof row.summary === "string" ? row.summary : "",
      costEstimateCop: Math.max(0, Number(row.cost_estimate_cop) || 0),
      createdAt: String(row.created_at),
      actorName: "actor_name" in row && typeof row.actor_name === "string" ? row.actor_name.trim() : "",
    }));
  } catch {
    return [];
  }
}

export async function loadMonthSpend(): Promise<AgentCenterView["monthSpend"]> {
  const periodLabel = new Date().toLocaleDateString("es-CO", { month: "long", year: "numeric" });
  const empty = { periodLabel, totalCostEstimateCop: 0, totalRuns: 0, byAgent: [] as AgentMonthSpend[] };

  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("agent_runs")
      .select("agent_id, cost_estimate_cop")
      .eq("tenant_id", tenantId)
      .gte("created_at", monthStartIso());

    if (error || !data) return empty;

    const map = new Map<string, AgentMonthSpend>();
    for (const row of data) {
      const agentId = String(row.agent_id);
      const current = map.get(agentId) ?? { agentId, runCount: 0, costEstimateCop: 0 };
      current.runCount += 1;
      current.costEstimateCop += Math.max(0, Number(row.cost_estimate_cop) || 0);
      map.set(agentId, current);
    }

    const byAgent = [...map.values()].sort((a, b) => a.agentId.localeCompare(b.agentId));
    return {
      periodLabel,
      totalCostEstimateCop: byAgent.reduce((sum, row) => sum + row.costEstimateCop, 0),
      totalRuns: byAgent.reduce((sum, row) => sum + row.runCount, 0),
      byAgent,
    };
  } catch {
    return empty;
  }
}