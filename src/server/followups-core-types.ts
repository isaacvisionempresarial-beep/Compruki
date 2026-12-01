export type {
  FollowupStatus,
  FollowupPriority,
  FollowupTask,
  OpenFollowupOpsCounts,
} from "@/server/followups-core-types-shape";
export {
  SELECT_PRO,
  SELECT_STAGE,
  SELECT_LEGACY,
} from "@/server/followups-core-types-shape";
export {
  missingTable,
  missingStageColumn,
  missingCrmProColumn,
} from "@/server/followups-core-types-missing";
export { normalizePriority, mapRow } from "@/server/followups-core-types-map";
