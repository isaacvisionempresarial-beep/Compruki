import { isFollowupStageId, type FollowupStageId } from "@/lib/crm-pipeline";
import { phoneCandidates, type SyncResult } from "@/server/followups-core";
import { syncOpenFollowupsAll } from "@/server/followups-pipeline-sync-all";
import { syncOpenFollowupsSoft } from "@/server/followups-pipeline-sync-soft";

export async function syncOpenFollowupsFromConversation(input: {
  tenantId: string;
  phone: string;
  assignedTo?: string;
  stage?: FollowupStageId;
  /** Dueño previo del chat; con assignScope soft solo se tocan libres o de este dueño. */
  previousAssignedTo?: string;
  assignScope?: "all" | "soft";
  /** Etapa previa del chat; con stageScope soft solo se tocan seguimientos en esa etapa. */
  previousStage?: FollowupStageId;
  stageScope?: "all" | "soft";
}): Promise<SyncResult> {
  try {
    const phones = phoneCandidates(input.phone);
    if (phones.length === 0) return { error: null };

    const patch: Record<string, unknown> = {};
    if (input.assignedTo !== undefined) patch.assigned_to = input.assignedTo.trim().slice(0, 80);
    if (input.stage && isFollowupStageId(input.stage)) patch.stage = input.stage;
    if (Object.keys(patch).length === 0) return { error: null };

    const softAssign =
      input.assignedTo !== undefined && (input.assignScope ?? "all") === "soft";
    const softStage =
      Boolean(input.stage && isFollowupStageId(input.stage)) &&
      (input.stageScope ?? "all") === "soft";

    if (softAssign || softStage) {
      return syncOpenFollowupsSoft({ ...input, phones, patch });
    }

    return syncOpenFollowupsAll({ tenantId: input.tenantId, phones, patch });
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo espejar el chat al CRM.",
    };
  }
}
