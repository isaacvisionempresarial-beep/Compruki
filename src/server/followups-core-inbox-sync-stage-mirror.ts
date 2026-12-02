import { shouldMirrorFollowupStageToConversation } from "@/lib/crm-contacts";
import type { FollowupStageId } from "@/lib/crm-pipeline";
import { createAdminSupabase } from "@/lib/supabase/admin";
import type { SyncResult } from "@/server/followups-core-inbox-sync-phones";
export async function mirrorStageForPhones(tenantId: string, phones: string[], stage: FollowupStageId, previousFollowupStage: FollowupStageId): Promise<SyncResult> {
  const supabase = createAdminSupabase(), now = new Date().toISOString(); const listed = await supabase.from("whatsapp_conversations").select("id, pipeline_stage").eq("tenant_id", tenantId).in("phone", phones);
  if (listed.error || !listed.data?.length) return { error: listed.error ? listed.error.message : null };
  const ids = listed.data.filter((row) => shouldMirrorFollowupStageToConversation(String(row.pipeline_stage ?? ""), previousFollowupStage)).map((row) => String(row.id)).filter(Boolean);
  if (ids.length === 0) return { error: null };
  const updated = await supabase.from("whatsapp_conversations").update({ pipeline_stage: stage, updated_at: now }).in("id", ids); return { error: updated.error ? updated.error.message : null };
}
