import { type FollowupStageId } from "@/lib/crm-pipeline";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { syncOpenFollowupsFromConversation } from "@/server/followups";
import { getInboxConversation } from "@/server/whatsapp-inbox-read";

export { assignConversation } from "@/server/whatsapp-inbox-mutate-conversation-assign";

export async function updateConversationPipeline(
  tenantId: string,
  conversationId: string,
  stage: FollowupStageId,
  status?: "open" | "pending" | "closed",
): Promise<{ syncWarning: string | null }> {
  const existing = await getInboxConversation(tenantId, conversationId);
  if (!existing) throw new Error("Conversación no encontrada.");
  const previousStage = existing.pipelineStage;
  const stageChanged = previousStage !== stage;
  const supabase = createAdminSupabase();
  const { data, error } = await supabase
    .from("whatsapp_conversations")
    .update({
      pipeline_stage: stage,
      ...(status ? { status } : {}),
      updated_at: new Date().toISOString(),
    })
    .eq("tenant_id", tenantId)
    .eq("id", conversationId)
    .select("phone")
    .maybeSingle();
  if (error) throw new Error(error.message);
  let syncWarning: string | null = null;
  if (stageChanged && data?.phone) {
    const sync = await syncOpenFollowupsFromConversation({
      tenantId,
      phone: String(data.phone),
      stage,
      previousStage,
      stageScope: "soft",
    });
    if (sync.error) {
      syncWarning = "Chat actualizado; no se pudo espejar la etapa al CRM.";
    }
  }
  return { syncWarning };
}
