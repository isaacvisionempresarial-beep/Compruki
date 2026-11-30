export {
  shouldInheritConversationAssignee,
  shouldInheritConversationStage,
  shouldMirrorFollowupAssigneeToConversation,
  shouldMirrorFollowupStageToConversation,
} from "@/lib/crm-contacts";
export type {
  FollowupPriority,
  FollowupStatus,
  FollowupTask,
  OpenFollowupOpsCounts,
} from "@/server/followups-core-types";
export {
  mapRow,
  missingCrmProColumn,
  missingStageColumn,
  missingTable,
  normalizePriority,
  SELECT_LEGACY,
  SELECT_PRO,
  SELECT_STAGE,
} from "@/server/followups-core-types";
export {
  probeFollowupCrmPro,
  probeFollowupPipeline,
  probeFollowupsTable,
} from "@/server/followups-core-probe";
export {
  dayAfter,
  mergeOpenFollowupBuckets,
  sortOpenFollowups,
} from "@/server/followups-core-sort";
export type { SyncResult } from "@/server/followups-core-inbox-sync";
export {
  phoneCandidates,
  syncInboxAssigneeByPhone,
  syncInboxStageByPhone,
} from "@/server/followups-core-inbox-sync";