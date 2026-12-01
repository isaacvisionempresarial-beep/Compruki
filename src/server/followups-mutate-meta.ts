import type { FollowupPriority } from "@/server/followups-core";
import { buildFollowupMetaPatch } from "@/server/followups-mutate-meta-patch";
import { runFollowupMetaUpdate } from "@/server/followups-mutate-meta-run";

export async function updateFollowupMeta(input: {
  id: string;
  assignedTo?: string;
  dueAt?: string | null;
  priority?: FollowupPriority;
  note?: string;
}): Promise<{ error: string | null; syncWarning?: string | null }> {
  const id = input.id.trim();
  if (!id) return { error: "Falta el seguimiento." };

  const built = buildFollowupMetaPatch(input);
  if (built.error) return { error: built.error };
  const patch = built.patch;
  if (Object.keys(patch).length === 0) return { error: null };

  return runFollowupMetaUpdate({ ...input, id, patch });
}
