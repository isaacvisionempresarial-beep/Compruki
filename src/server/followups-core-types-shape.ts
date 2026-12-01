import type { FollowupStageId } from "@/lib/crm-pipeline";

export type FollowupStatus = "open" | "done" | "dismissed";
export type FollowupPriority = "low" | "normal" | "high";

export type FollowupTask = {
  id: string;
  phone: string;
  customerName: string;
  orderNumber: string;
  note: string;
  stage: FollowupStageId;
  status: FollowupStatus;
  assignedTo: string;
  dueAt: string | null;
  priority: FollowupPriority;
  createdBy: string;
  resolvedBy: string;
  resolvedAt: string | null;
  createdAt: string;
};

export type OpenFollowupOpsCounts = {
  open: number;
  overdue: number;
  today: number;
  high: number;
  mine: number;
};

export const SELECT_PRO =
  "id, phone, customer_name, order_number, note, stage, status, assigned_to, due_at, priority, created_by, resolved_by, resolved_at, created_at";

export const SELECT_STAGE =
  "id, phone, customer_name, order_number, note, stage, status, created_by, resolved_by, resolved_at, created_at";

export const SELECT_LEGACY =
  "id, phone, customer_name, order_number, note, status, created_by, resolved_by, resolved_at, created_at";
