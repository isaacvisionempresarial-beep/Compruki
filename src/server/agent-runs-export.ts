import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import type { AgentRunExportRow } from "@/server/agent-runs-types";
import { selectRunRows } from "@/server/agent-runs-query";

export { agentRunsToCsv } from "@/server/agent-runs-export-csv";

export async function listAgentRunsForExport(limit = 500): Promise<AgentRunExportRow[]> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const rows = await selectRunRows(
      supabase,
      tenantId,
      "id, agent_id, status, summary, cost_estimate_cop, created_at, created_by, actor_name",
      Math.min(1000, Math.max(1, limit)),
    );
    if (!rows) return [];

    return rows.map((row) => ({
      id: String(row.id),
      agentId: String(row.agent_id),
      status: String(row.status),
      summary: typeof row.summary === "string" ? row.summary : "",
      costEstimateCop: Math.max(0, Number(row.cost_estimate_cop) || 0),
      createdAt: String(row.created_at),
      createdBy: row.created_by ? String(row.created_by) : "",
      actorName: typeof row.actor_name === "string" ? row.actor_name.trim() : "",
    }));
  } catch {
    return [];
  }
}
