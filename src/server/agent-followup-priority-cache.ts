import type { FollowupPriority } from "@/server/agent-followup-priority-types";

let priorityCache: FollowupPriority | null = null;

export function rememberFollowupPriority(pack: FollowupPriority) {
  priorityCache = pack;
}

export function getFollowupPriorityPreview(): FollowupPriority | null {
  return priorityCache;
}

/** Solo tests. */
export function clearFollowupPriorityCache() {
  priorityCache = null;
}