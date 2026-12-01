import { isFollowupStageId, type FollowupStageId } from "@/lib/crm-pipeline";
import type { SyncResult } from "@/server/followups-core";
import { filterSoftSyncIds } from "@/server/followups-pipeline-sync-soft-filter";
import { updateFollowupIdsWithStageFallback } from "@/server/followups-pipeline-sync-soft-update";
import { listOpenFollowupsForSoftSync } from "@/server/followups-pipeline-sync-soft-list";

export async function syncOpenFollowupsSoft(input: {
  tenantId: string;
  phones: string[];
  patch: Record<string, unknown>;
  assignedTo?: string;
  stage?: FollowupStageId;
  previousAssignedTo?: string;
  assignScope?: "all" | "soft";
  previousStage?: FollowupStageId;
  stageScope?: "all" | "soft";
}): Promise<SyncResult> {
  const softAssign =
    input.assignedTo !== undefined && (input.assignScope ?? "all") === "soft";
  const softStage =
    Boolean(input.stage && isFollowupStageId(input.stage)) &&
    (input.stageScope ?? "all") === "soft";

  const listed = await listOpenFollowupsForSoftSync({
    tenantId: input.tenantId,
    phones: input.phones,
    patch: input.patch,
    softStage,
  });
  if ("error" in listed) return listed;

  const ids = filterSoftSyncIds(listed.rows, {
    softAssign,
    softStage,
    previousAssignedTo: input.previousAssignedTo,
    previousStage: input.previousStage,
  });
  if (ids.length === 0) return { error: null };
  return updateFollowupIdsWithStageFallback(ids, input.patch);
}
