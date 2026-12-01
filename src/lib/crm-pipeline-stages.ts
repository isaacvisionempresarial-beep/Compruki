export type { FollowupStageDef, FollowupStageId } from "@/lib/crm-pipeline-stages-defs";
export { FOLLOWUP_OPEN_STAGES } from "@/lib/crm-pipeline-stages-defs";
export { forwardFollowupStage, nextFollowupStages } from "@/lib/crm-pipeline-stages-nav";

import { FOLLOWUP_OPEN_STAGES, type FollowupStageId } from "@/lib/crm-pipeline-stages-defs";

const STAGE_IDS = new Set<string>(FOLLOWUP_OPEN_STAGES.map((stage) => stage.id));

export function isFollowupStageId(value: string): value is FollowupStageId {
  return STAGE_IDS.has(value);
}

export function normalizeFollowupStage(value: string | null | undefined): FollowupStageId {
  const raw = (value ?? "").trim().toLowerCase();
  return isFollowupStageId(raw) ? raw : "nuevo";
}

export function followupStageLabel(stage: FollowupStageId) {
  return FOLLOWUP_OPEN_STAGES.find((item) => item.id === stage)?.label ?? "Lead";
}
