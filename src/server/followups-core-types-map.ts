import { normalizeFollowupStage } from "@/lib/crm-pipeline";
import type { FollowupPriority, FollowupStatus, FollowupTask } from "@/server/followups-core-types-shape";

export function normalizePriority(value: string | null | undefined): FollowupPriority {
  const raw = (value ?? "").trim().toLowerCase();
  if (raw === "low" || raw === "high") return raw;
  return "normal";
}

export function mapRow(row: Record<string, unknown>): FollowupTask {
  const statusRaw = String(row.status ?? "open");
  const status: FollowupStatus =
    statusRaw === "done" || statusRaw === "dismissed" ? statusRaw : "open";
  return {
    id: String(row.id),
    phone: String(row.phone ?? ""),
    customerName: typeof row.customer_name === "string" ? row.customer_name : "",
    orderNumber: typeof row.order_number === "string" ? row.order_number : "",
    note: typeof row.note === "string" ? row.note : "",
    stage: normalizeFollowupStage(typeof row.stage === "string" ? row.stage : "nuevo"),
    status,
    assignedTo: typeof row.assigned_to === "string" ? row.assigned_to : "",
    dueAt: row.due_at ? String(row.due_at) : null,
    priority: normalizePriority(typeof row.priority === "string" ? row.priority : "normal"),
    createdBy: typeof row.created_by === "string" ? row.created_by : "",
    resolvedBy: typeof row.resolved_by === "string" ? row.resolved_by : "",
    resolvedAt: row.resolved_at ? String(row.resolved_at) : null,
    createdAt: String(row.created_at ?? ""),
  };
}
