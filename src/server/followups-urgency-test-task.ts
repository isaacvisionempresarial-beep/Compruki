import type { FollowupTask } from "@/server/followups";

export function urgencyTestTask(partial: Partial<FollowupTask> & Pick<FollowupTask, "id">): FollowupTask {
  return {
    phone: "3001234567",
    customerName: "Ana",
    orderNumber: "",
    note: "",
    stage: "nuevo",
    status: "open",
    assignedTo: "",
    dueAt: null,
    priority: "normal",
    createdBy: "",
    resolvedBy: "",
    resolvedAt: null,
    createdAt: "2026-11-01T10:00:00.000Z",
    ...partial,
  };
}
