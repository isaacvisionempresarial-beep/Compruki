import { normalizeFollowupStage } from "@/lib/crm-pipeline";
import type { FollowupPriority, FollowupStatus, FollowupTask } from "@/server/followups-core-types-shape";

export function normalizePriority(value: string | null | undefined): FollowupPriority {
  const raw = (value ?? "").trim().toLowerCase();
  if (raw === "low" || raw === "high") return raw;
  return "normal";
}

const text = (value: unknown) => (typeof value === "string" ? value : "");

export function mapRow(row: Record<string, unknown>): FollowupTask {
  const statusRaw = String(row.status ?? "open");
  const status: FollowupStatus = statusRaw === "done" || statusRaw === "dismissed" ? statusRaw : "open";
  return {
    id: String(row.id), phone: String(row.phone ?? ""),
    customerName: text(row.customer_name), orderNumber: text(row.order_number), note: text(row.note),
    stage: normalizeFollowupStage(typeof row.stage === "string" ? row.stage : "nuevo"),
    status, assignedTo: text(row.assigned_to), dueAt: row.due_at ? String(row.due_at) : null,
    priority: normalizePriority(typeof row.priority === "string" ? row.priority : "normal"),
    createdBy: text(row.created_by), resolvedBy: text(row.resolved_by),
    resolvedAt: row.resolved_at ? String(row.resolved_at) : null, createdAt: String(row.created_at ?? ""),
  };
}
