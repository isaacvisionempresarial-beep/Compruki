import type { FollowupTask } from "@/server/followups-core-types-shape";
import { followupPriorityOf, followupStageOf, followupStatusOf, text } from "@/server/followups-core-types-map-parse";
export { normalizePriority } from "@/server/followups-core-types-map-parse";
export function mapRow(row: Record<string, unknown>): FollowupTask {
  return {
    id: String(row.id), phone: String(row.phone ?? ""),
    customerName: text(row.customer_name), orderNumber: text(row.order_number), note: text(row.note),
    stage: followupStageOf(row.stage),
    status: followupStatusOf(row.status), assignedTo: text(row.assigned_to), dueAt: row.due_at ? String(row.due_at) : null,
    priority: followupPriorityOf(row.priority),
    createdBy: text(row.created_by), resolvedBy: text(row.resolved_by),
    resolvedAt: row.resolved_at ? String(row.resolved_at) : null, createdAt: String(row.created_at ?? ""),
  };
}
