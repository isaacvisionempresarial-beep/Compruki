import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";

const COLS = "id, agent_id, status, summary, cost_estimate_cop, created_at";

export async function loadRecentRuns() {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const query = (cols: string) => supabase.from("agent_runs").select(cols).eq("tenant_id", tenantId).order("created_at", { ascending: false }).limit(8);
    const first = await query(`${COLS}, actor_name`);
    const loaded = first.error && first.error.message.includes("actor_name") ? await query(COLS) : first;
    if (loaded.error || !loaded.data) return [];
    return (loaded.data as unknown as Record<string, unknown>[]).map((row) => ({
      id: String(row.id), agentId: String(row.agent_id), status: String(row.status),
      summary: typeof row.summary === "string" ? row.summary : "",
      costEstimateCop: Math.max(0, Number(row.cost_estimate_cop) || 0), createdAt: String(row.created_at),
      actorName: typeof row.actor_name === "string" ? row.actor_name.trim() : "",
    }));
  } catch {
    return [];
  }
}
