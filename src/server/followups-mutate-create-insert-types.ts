import type { FollowupStageId } from "@/lib/crm-pipeline";
import type { FollowupPriority } from "@/server/followups-core";
export type FollowupInsertInput = {
  tenantId: string; phone: string; customerName: string; orderNumber: string; note: string; stage: FollowupStageId;
  createdBy: string; assignedTo: string; dueAt: string | null; priority: FollowupPriority;
};
export type FollowupInsertResult = { error: string | null; id: string | null; syncWarning?: string | null };
