import { listOpenFollowups } from "@/server/followups";
import type { PendingApproval } from "@/server/agent-central-types";

export { listPendingQuestionApprovals } from "@/server/agent-central-pending-inbox-questions";

export async function listPendingFollowupApprovals(): Promise<PendingApproval[]> {
  const tasks = await listOpenFollowups(12);
  return tasks.map((task) => ({
    id: task.id, kind: "seguimiento" as const, label: task.orderNumber || task.customerName || task.phone,
    detail: [task.customerName || "Sin nombre", task.note.slice(0, 120), "CRM · no enviado"].filter(Boolean).join(" · "),
    href: "/panel/clientes", actionable: false,
  }));
}
