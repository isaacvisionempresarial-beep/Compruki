import { sendInboxText } from "@/server/whatsapp-inbox";
import { BOT_ACTOR } from "@/server/whatsapp-bot-core";

export async function sendWhatsAppBotHandoffWaitMessage(input: {
  tenantId: string;
  conversationId: string;
}): Promise<{ handled: boolean; reason: string }> {
  try {
    await sendInboxText({
      tenantId: input.tenantId,
      conversationId: input.conversationId,
      body: "Un asesor te atenderá en breve. Si puedes, deja el número de pedido o el producto en una frase.",
      actorName: BOT_ACTOR,
    });
  } catch {
    /* ignore */
  }
  return { handled: true, reason: "handoff-en-espera" };
}
