import { createAdminSupabase } from "@/lib/supabase/admin";
import { mapRow, missingStageColumn, SELECT_LEGACY, SELECT_STAGE, sortOpenFollowups, type FollowupTask } from "@/server/followups-core";

export async function listOpenFollowupsFallback(tenantId: string, capped: number): Promise<FollowupTask[]> {
  const supabase = createAdminSupabase();
  const load = (select: string) => supabase.from("followup_tasks").select(select).eq("tenant_id", tenantId).eq("status", "open").order("created_at", { ascending: false }).limit(capped);
  const sorted = (rows: unknown[]) => sortOpenFollowups(rows.map((row) => mapRow(row as Record<string, unknown>)));
  const withStage = await load(SELECT_STAGE);
  if (!withStage.error && withStage.data) return sorted(withStage.data);
  if (!withStage.error || !missingStageColumn(withStage.error.message)) return [];
  const legacy = await load(SELECT_LEGACY);
  return legacy.error || !legacy.data ? [] : sorted(legacy.data);
}
