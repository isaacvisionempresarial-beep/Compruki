import {
  FOLLOWUP_OPEN_STAGES,
  normalizeFollowupStage,
  type FollowupStageId,
} from "@/lib/crm-pipeline-stages";

export function groupFollowupsByStage<T extends { stage: FollowupStageId }>(tasks: T[]) {
  const buckets = Object.fromEntries(FOLLOWUP_OPEN_STAGES.map((stage) => [stage.id, [] as T[]])) as Record<
    FollowupStageId,
    T[]
  >;
  for (const task of tasks) {
    buckets[normalizeFollowupStage(task.stage)].push(task);
  }
  return buckets;
}
