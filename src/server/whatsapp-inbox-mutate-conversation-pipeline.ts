import { type FollowupStageId } from "@/lib/crm-pipeline";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getInboxConversation } from "@/server/whatsapp-inbox-read";
import { pipelineSyncWarning } from "@/server/whatsapp-inbox-mutate-conversation-pipeline-sync";
export { assignConversation } from "@/server/whatsapp-inbox-mutate-conversation-assign";
export async function updateConversationPipeline(tenantId: string, conversationId: string, stage: FollowupStageId, status?: "open" | "pending" | "closed"): Promise<{ syncWarning: string | null }> {
  const existing = await getInboxConversation(tenantId, conversationId); if (!existing) throw new Error("Conversación no encontrada.");
  const previousStage = existing.pipelineStage;
  const { data, error } = await createAdminSupabase().from("whatsapp_conversations").update({ pipeline_stage: stage, ...(status ? { status } : {}), updated_at: new Date().toISOString() })
    .eq("tenant_id", tenantId).eq("id", conversationId).select("phone").maybeSingle();
  if (error) throw new Error(error.message);
  return { syncWarning: previousStage !== stage && data?.phone ? await pipelineSyncWarning({ tenantId, phone: String(data.phone), stage, previousStage, stageScope: "soft" }) : null };
}
