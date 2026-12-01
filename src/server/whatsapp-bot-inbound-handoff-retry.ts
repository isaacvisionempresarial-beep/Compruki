import { sendInboxText } from "@/server/whatsapp-inbox";
import { BOT_ACTOR } from "@/server/whatsapp-bot-core";
import { buildReply } from "@/server/whatsapp-bot-replies";
import { patchConversationBot } from "@/server/whatsapp-bot-state";

export async function retryWhatsAppBotHandoff(input: {
  tenantId: string;
  conversationId: string;
  phone: string;
  contactName: string;
  body: string;
}): Promise<{ handled: boolean; reason: string }> {
  const built = await buildReply({
    tenantId: input.tenantId,
    phone: input.phone,
    contactName: input.contactName,
    body: input.body,
  });
  if (built.reply && !built.handoff) {
    try {
      await sendInboxText({
        tenantId: input.tenantId,
        conversationId: input.conversationId,
        body: built.reply.slice(0, 4000),
        actorName: BOT_ACTOR,
      });
      await patchConversationBot(input.tenantId, input.conversationId, {
        bot_last_intent: built.intent,
      });
      return { handled: true, reason: "reintento-ok" };
    } catch {
      return { handled: false, reason: "envio-fallo" };
    }
  }
  try {
    await sendInboxText({
      tenantId: input.tenantId,
      conversationId: input.conversationId,
      body: "Sigo intentando ayudarte con lo que está en la ficha y las FAQ. Un asesor tomará el chat si hace falta.",
      actorName: BOT_ACTOR,
    });
  } catch {
    /* ignore */
  }
  return { handled: true, reason: "handoff-espera" };
}
