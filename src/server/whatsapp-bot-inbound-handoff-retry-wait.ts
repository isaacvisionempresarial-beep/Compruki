import { sendInboxText } from "@/server/whatsapp-inbox";
import { BOT_ACTOR } from "@/server/whatsapp-bot-core";

export async function sendHandoffWaitNotice(tenantId: string, conversationId: string) {
  try {
    await sendInboxText({
      tenantId,
      conversationId,
      body: "Sigo intentando ayudarte con lo que está en la ficha y las FAQ. Un asesor tomará el chat si hace falta.",
      actorName: BOT_ACTOR,
    });
  } catch {
    /* ignore */
  }
}
