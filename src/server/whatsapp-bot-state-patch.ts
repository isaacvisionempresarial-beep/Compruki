import { createAdminSupabase } from "@/lib/supabase/admin";

export { countBotSendsToday } from "@/server/whatsapp-bot-state-count";

export async function patchConversationBot(tenantId: string, conversationId: string, patch: Record<string, unknown>) {
  // Errores ignorados a propósito (p. ej. columnas ausentes en piloto sin migración).
  await createAdminSupabase().from("whatsapp_conversations")
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq("tenant_id", tenantId).eq("id", conversationId);
}

export async function markHumanTookOverWhatsApp(tenantId: string, conversationId: string) {
  await patchConversationBot(tenantId, conversationId, {
    bot_mode: "human", human_took_over_at: new Date().toISOString(), bot_handoff_started_at: null,
  });
}
