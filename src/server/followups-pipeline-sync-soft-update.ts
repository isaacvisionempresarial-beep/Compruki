import { createAdminSupabase } from "@/lib/supabase/admin";
import { missingCrmProColumn, type SyncResult } from "@/server/followups-core";

export async function updateFollowupIdsWithStageFallback(
  ids: string[],
  patch: Record<string, unknown>,
): Promise<SyncResult> {
  const supabase = createAdminSupabase();
  const withPro = await supabase.from("followup_tasks").update(patch).in("id", ids);
  if (withPro.error && missingCrmProColumn(withPro.error.message) && patch.stage) {
    const fallback = await supabase
      .from("followup_tasks")
      .update({ stage: patch.stage })
      .in("id", ids);
    if (fallback.error) return { error: fallback.error.message };
    return { error: null };
  }
  if (withPro.error) return { error: withPro.error.message };
  return { error: null };
}
