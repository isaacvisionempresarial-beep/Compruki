import { sendInboxTemplate, sendInboxText } from "@/server/whatsapp-inbox";
import { BOT_ACTOR } from "@/server/whatsapp-bot-core";

export async function sendBotReengage(
  tenantId: string,
  conversationId: string,
  hoursLeft: number,
  contactName: string,
) {
  try {
    await sendInboxText({
      tenantId,
      conversationId,
      body: `Hola. Quedan unas ${hoursLeft} h de ventana de WhatsApp para seguir en este chat. ¿Te ayudamos con tu pedido o producto antes de que se cierre?`,
      actorName: BOT_ACTOR,
    });
    return true;
  } catch {
    try {
      await sendInboxTemplate({
        tenantId,
        conversationId,
        templateName: "saludo_compruki",
        language: "es_CO",
        values: [contactName.split(/\s+/)[0] || "cliente"],
        actorName: BOT_ACTOR,
      });
      return true;
    } catch {
      return false;
    }
  }
}
