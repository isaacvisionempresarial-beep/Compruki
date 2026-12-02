import type { FollowupPriority } from "@/server/followups-core";

export type FollowupMetaUpdateInput = {
  id: string; assignedTo?: string; dueAt?: string | null; priority?: FollowupPriority; note?: string; patch: Record<string, unknown>;
};
