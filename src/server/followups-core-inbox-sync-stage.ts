import {
  shouldMirrorFollowupStageToConversation,
} from "@/lib/crm-contacts";
import type { FollowupStageId } from "@/lib/crm-pipeline";
import { createAdminSupabase } from "@/lib/supabase/admin";
import {
  phoneCandidates,
  type SyncResult,
} from "@/server/followups-core-inbox-sync-phones";

export async function syncInboxStageByPhone(
  tenantId: string,
  phoneRaw: string,
  stage: FollowupStageId,
  previousFollowupStage: FollowupStageId = "nuevo",
): Promise<SyncResult> {
  try {
    const phones = phoneCandidates(phoneRaw);
    if (phones.length === 0) return { error: null };
    const supabase = createAdminSupabase();
    const now = new Date().toISOString();
    const listed = await supabase
      .from("whatsapp_conversations")
      .select("id, pipeline_stage")
      .eq("tenant_id", tenantId)
      .in("phone", phones);
    if (listed.error) return { error: listed.error.message };
    if (!listed.data?.length) return { error: null };
    const ids = listed.data
      .filter((row) =>
        shouldMirrorFollowupStageToConversation(String(row.pipeline_stage ?? ""), previousFollowupStage),
      )
      .map((row) => String(row.id))
      .filter(Boolean);
    if (ids.length === 0) return { error: null };
    const updated = await supabase
      .from("whatsapp_conversations")
      .update({ pipeline_stage: stage, updated_at: now })
      .in("id", ids);
    if (updated.error) return { error: updated.error.message };
    return { error: null };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "No se pudo espejar la etapa al Inbox." };
  }
}
