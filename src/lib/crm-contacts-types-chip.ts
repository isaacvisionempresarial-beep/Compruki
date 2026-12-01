import type { FollowupStageId } from "@/lib/crm-pipeline";

export type PhoneFollowupChip = {
  id: string;
  note: string;
  stage: FollowupStageId;
  stageLabel: string;
  dueAt: string | null;
  dueLabel: string;
  priority: "low" | "normal" | "high";
  assignedTo: string;
  orderNumber: string;
  overdue: boolean;
  dueToday: boolean;
  high: boolean;
  openCount: number;
};
