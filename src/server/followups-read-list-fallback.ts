import { createAdminSupabase } from "@/lib/supabase/admin";
import {
  mapRow,
  missingStageColumn,
  SELECT_LEGACY,
  SELECT_STAGE,
  sortOpenFollowups,
  type FollowupTask,
} from "@/server/followups-core";

export async function listOpenFollowupsFallback(
  tenantId: string,
  capped: number,
): Promise<FollowupTask[]> {
  const supabase = createAdminSupabase();
  const withStage = await supabase
    .from("followup_tasks")
    .select(SELECT_STAGE)
    .eq("tenant_id", tenantId)
    .eq("status", "open")
    .order("created_at", { ascending: false })
    .limit(capped);
  if (!withStage.error && withStage.data) {
    return sortOpenFollowups(withStage.data.map((row) => mapRow(row as Record<string, unknown>)));
  }
  if (withStage.error && missingStageColumn(withStage.error.message)) {
    const legacy = await supabase
      .from("followup_tasks")
      .select(SELECT_LEGACY)
      .eq("tenant_id", tenantId)
      .eq("status", "open")
      .order("created_at", { ascending: false })
      .limit(capped);
    if (legacy.error || !legacy.data) return [];
    return sortOpenFollowups(legacy.data.map((row) => mapRow(row as Record<string, unknown>)));
  }
  return [];
}
