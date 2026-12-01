import type { AgentRunExportRow } from "@/server/agent-runs-types";

export function agentRunsToCsv(rows: AgentRunExportRow[]): string {
  const header = ["id", "agent_id", "status", "cost_estimate_cop", "created_at", "created_by", "actor_name", "summary"];
  const lines = [header.join(",")];
  for (const row of rows) {
    const cells = [row.id, row.agentId, row.status, String(row.costEstimateCop), row.createdAt, row.createdBy, row.actorName, row.summary];
    lines.push(cells.map((cell) => csvCell(cell)).join(","));
  }
  // BOM para que Excel (es-CO) abra UTF-8 sin romper tildes.
  return `\uFEFF${lines.join("\r\n")}\r\n`;
}

function csvCell(value: string) {
  const escaped = value.replace(/"/g, '""');
  return `"${escaped}"`;
}
