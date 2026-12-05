export { shouldInheritConversationAssignee, shouldInheritConversationStage, shouldMirrorFollowupAssigneeToConversation, shouldMirrorFollowupStageToConversation } from "@/server/followups-core";
export type { FollowupPriority, FollowupStatus, FollowupTask, OpenFollowupOpsCounts } from "@/server/followups-core";
export { mergeOpenFollowupBuckets, probeFollowupCrmPro, probeFollowupPipeline, probeFollowupsTable } from "@/server/followups-core";
export { countOpenFollowupOps, countOpenFollowupsByPhone, countOverdueOpenFollowups, listOpenFollowups } from "@/server/followups-read";
export {
  advancePipelineOnCustomerReply,
  advancePipelineOnOperatorOutbound,
  advancePipelineOnOrderPlaced,
  advancePipelineOnOrderDelivered,
  ensureLeadFromInbound,
  schedulePipelineOnOrderPlaced,
  schedulePipelineOnOrderDelivered,
  syncOpenFollowupsFromConversation,
} from "@/server/followups-pipeline";
export { createFollowup, moveFollowupStage, resolveFollowup, updateFollowupMeta } from "@/server/followups-mutate";
export { appendFollowupNote, removeFollowupNote } from "@/server/followups-mutate-notes";
