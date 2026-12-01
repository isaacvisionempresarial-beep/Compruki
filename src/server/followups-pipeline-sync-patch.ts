import { isFollowupStageId, type FollowupStageId } from "@/lib/crm-pipeline";

type PatchInput = { assignedTo?: string; stage?: FollowupStageId; assignScope?: "all" | "soft"; stageScope?: "all" | "soft" };

export function buildFollowupSyncPatch(input: PatchInput) {
  const patch: Record<string, unknown> = {};
  if (input.assignedTo !== undefined) patch.assigned_to = input.assignedTo.trim().slice(0, 80);
  if (input.stage && isFollowupStageId(input.stage)) patch.stage = input.stage;
  const softAssign = input.assignedTo !== undefined && (input.assignScope ?? "all") === "soft";
  const softStage = Boolean(input.stage && isFollowupStageId(input.stage)) && (input.stageScope ?? "all") === "soft";
  return { patch, soft: softAssign || softStage };
}
