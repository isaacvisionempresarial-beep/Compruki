import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";

export { loadMonthSpend } from "@/server/agent-gateway-spend-month";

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
