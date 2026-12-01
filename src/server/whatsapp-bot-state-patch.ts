import { createAdminSupabase } from "@/lib/supabase/admin";
import { BOT_ACTOR } from "@/server/whatsapp-bot-core";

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

export async function countBotSendsToday(tenantId: string) {
  const supabase = createAdminSupabase();
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const { count, error } = await supabase.from("whatsapp_messages")
    .select("id", { count: "exact", head: true })
    .eq("tenant_id", tenantId).eq("direction", "outbound").eq("created_by", BOT_ACTOR)
    .gte("created_at", start.toISOString());
  if (error) return 0;
  return count ?? 0;
}
