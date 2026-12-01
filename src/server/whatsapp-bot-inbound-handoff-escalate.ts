import { sendInboxText } from "@/server/whatsapp-inbox";
import { BOT_ACTOR } from "@/server/whatsapp-bot-core";
import { escalateToCrm } from "@/server/whatsapp-bot-handoffs";
import { patchConversationBot } from "@/server/whatsapp-bot-state";

export async function escalateWhatsAppBotHandoff(input: {
  tenantId: string;
  conversationId: string;
  phone: string;
  contactName: string;
  body: string;
}): Promise<{ handled: boolean; reason: string }> {
  await escalateToCrm(input.tenantId, input.phone, input.contactName, input.body);
  await patchConversationBot(input.tenantId, input.conversationId, {
    bot_mode: "paused",
    bot_escalated_at: new Date().toISOString(),
  });
  try {
    await sendInboxText({
      tenantId: input.tenantId,
      conversationId: input.conversationId,
      body: "Dejé tu caso en seguimiento CRM para que un asesor te contacte pronto. Gracias por tu paciencia.",
      actorName: BOT_ACTOR,
    });
  } catch {
    /* ventana cerrada */
  }
  return { handled: true, reason: "escalado-crm" };
}
