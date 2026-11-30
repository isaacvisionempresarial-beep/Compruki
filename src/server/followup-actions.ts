"use server";

export {
  createFollowupAction,
  moveFollowupStageAction,
  resolveFollowupAction,
  updateFollowupMetaAction,
} from "@/server/followup-actions-crud";

export { createSuggestedFollowupAction, prioritizeFollowupsAction } from "@/server/followup-actions-agent";