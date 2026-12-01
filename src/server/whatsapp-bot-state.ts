import { createAdminSupabase } from "@/lib/supabase/admin";
import { getInboxConversation } from "@/server/whatsapp-inbox";
import { missingBotColumns } from "@/server/whatsapp-bot-core";

export {
  patchConversationBot,
  markHumanTookOverWhatsApp,
  countBotSendsToday,
} from "@/server/whatsapp-bot-state-patch";

export async function readConversationBotState(tenantId: string, conversationId: string) {
  const supabase = createAdminSupabase();
  const { data, error } = await supabase
    .from("whatsapp_conversations")
    .select("id, phone, contact_name, bot_mode, bot_handoff_started_at, bot_escalated_at, human_took_over_at, assigned_to")
    .eq("tenant_id", tenantId)
    .eq("id", conversationId)
    .maybeSingle();
  if (error) {
    if (missingBotColumns(error.message)) {
      const basic = await getInboxConversation(tenantId, conversationId);
      return basic
        ? {
            id: basic.id,
            phone: basic.phone,
            contactName: basic.contactName,
            botMode: "auto" as const,
            botHandoffStartedAt: null as string | null,
            botEscalatedAt: null as string | null,
            humanTookOverAt: null as string | null,
            assignedTo: basic.assignedTo,
          }
        : null;
    }
    return null;
  }
  if (!data) return null;
  const mode = String(data.bot_mode ?? "auto");
  return {
    id: String(data.id),
    phone: String(data.phone ?? ""),
    contactName: String(data.contact_name ?? ""),
    botMode: mode === "paused" || mode === "human" ? mode : ("auto" as const),
    botHandoffStartedAt: data.bot_handoff_started_at ? String(data.bot_handoff_started_at) : null,
    botEscalatedAt: data.bot_escalated_at ? String(data.bot_escalated_at) : null,
    humanTookOverAt: data.human_took_over_at ? String(data.human_took_over_at) : null,
    assignedTo: String(data.assigned_to ?? ""),
  };
}
