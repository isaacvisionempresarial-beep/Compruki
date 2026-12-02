import { sendInboxText } from "@/server/whatsapp-inbox";
import { BOT_ACTOR } from "@/server/whatsapp-bot-core";
import type { buildReply } from "@/server/whatsapp-bot-replies";
import { patchConversationBot } from "@/server/whatsapp-bot-state";
export async function sendRetryReply(input: { tenantId: string; conversationId: string }, reply: string, intent: Awaited<ReturnType<typeof buildReply>>["intent"]): Promise<{ handled: boolean; reason: string }> {
  try {
    await sendInboxText({ tenantId: input.tenantId, conversationId: input.conversationId, body: reply.slice(0, 4000), actorName: BOT_ACTOR });
    await patchConversationBot(input.tenantId, input.conversationId, { bot_last_intent: intent }); return { handled: true, reason: "reintento-ok" };
  } catch { return { handled: false, reason: "envio-fallo" }; }
}
