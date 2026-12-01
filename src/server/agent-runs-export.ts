import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import type { AgentRunExportRow } from "@/server/agent-runs-types";
import { selectRunRows } from "@/server/agent-runs-query";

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

export function agentRunsToCsv(rows: AgentRunExportRow[]): string {
  const header = ["id", "agent_id", "status", "cost_estimate_cop", "created_at", "created_by", "actor_name", "summary"];
  const lines = [header.join(",")];
  for (const row of rows) {
    lines.push(
      [
        csvCell(row.id),
        csvCell(row.agentId),
        csvCell(row.status),
        csvCell(String(row.costEstimateCop)),
        csvCell(row.createdAt),
        csvCell(row.createdBy),
        csvCell(row.actorName),
        csvCell(row.summary),
      ].join(","),
    );
  }
  // BOM para que Excel (es-CO) abra UTF-8 sin romper tildes.
  return `\uFEFF${lines.join("\r\n")}\r\n`;
}

function csvCell(value: string) {
  const escaped = value.replace(/"/g, '""');
  return `"${escaped}"`;
}