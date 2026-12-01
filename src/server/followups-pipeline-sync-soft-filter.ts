import { shouldInheritConversationAssignee, shouldInheritConversationStage } from "@/lib/crm-contacts";
import type { FollowupStageId } from "@/lib/crm-pipeline";

export function filterSoftSyncIds(
  rows: Array<{ id: unknown; assigned_to?: unknown; stage?: unknown }>,
  input: {
    softAssign: boolean;
    softStage: boolean;
    previousAssignedTo?: string;
    previousStage?: FollowupStageId;
  },
) {
  const prevAssignee = input.previousAssignedTo ?? "";
  const prevStage = input.previousStage ?? "nuevo";
  return rows
    .filter((row) => {
      if (
        input.softAssign &&
        !shouldInheritConversationAssignee(String(row.assigned_to ?? ""), prevAssignee)
      ) {
        return false;
      }
      if (
        input.softStage &&
        !shouldInheritConversationStage(String(row.stage ?? ""), prevStage)
      ) {
        return false;
      }
      return true;
    })
    .map((row) => String(row.id))
    .filter(Boolean);
}
