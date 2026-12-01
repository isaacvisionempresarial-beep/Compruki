import { createAdminSupabase } from "@/lib/supabase/admin";
import { getInboxConversation } from "@/server/whatsapp-inbox";
import { missingBotColumns } from "@/server/whatsapp-bot-core";
import { basicBotState } from "@/server/whatsapp-bot-state-basic";

export { patchConversationBot, markHumanTookOverWhatsApp, countBotSendsToday } from "@/server/whatsapp-bot-state-patch";

const iso = (value: unknown) => (value ? String(value) : null);

export async function readConversationBotState(tenantId: string, conversationId: string) {
  const { data, error } = await createAdminSupabase().from("whatsapp_conversations")
    .select("id, phone, contact_name, bot_mode, bot_handoff_started_at, bot_escalated_at, human_took_over_at, assigned_to")
    .eq("tenant_id", tenantId).eq("id", conversationId).maybeSingle();
  if (error) {
    if (!missingBotColumns(error.message)) return null;
    const basic = await getInboxConversation(tenantId, conversationId);
    return basic ? basicBotState(basic) : null;
  }
  if (!data) return null;
  const mode = String(data.bot_mode ?? "auto");
  return {
    id: String(data.id), phone: String(data.phone ?? ""), contactName: String(data.contact_name ?? ""),
    botMode: mode === "paused" || mode === "human" ? mode : ("auto" as const),
    botHandoffStartedAt: iso(data.bot_handoff_started_at), botEscalatedAt: iso(data.bot_escalated_at),
    humanTookOverAt: iso(data.human_took_over_at), assignedTo: String(data.assigned_to ?? ""),
  };
}
