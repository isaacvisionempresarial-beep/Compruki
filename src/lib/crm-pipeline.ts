export type { FollowupStageDef, FollowupStageId } from "@/lib/crm-pipeline-stages";
export {
  FOLLOWUP_OPEN_STAGES,
  followupStageLabel,
  forwardFollowupStage,
  isFollowupStageId,
  nextFollowupStages,
  normalizeFollowupStage,
} from "@/lib/crm-pipeline-stages";
export { groupFollowupsByStage } from "@/lib/crm-pipeline-groups";
