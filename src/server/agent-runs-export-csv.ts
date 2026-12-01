import type { AgentRunExportRow } from "@/server/agent-runs-types";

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
