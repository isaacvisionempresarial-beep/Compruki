import { buildReply } from "@/server/whatsapp-bot-replies";
import { sendHandoffWaitNotice } from "@/server/whatsapp-bot-inbound-handoff-retry-wait";
import { sendRetryReply } from "@/server/whatsapp-bot-inbound-handoff-retry-send";
export async function retryWhatsAppBotHandoff(input: { tenantId: string; conversationId: string; phone: string; contactName: string; body: string }): Promise<{ handled: boolean; reason: string }> {
  const built = await buildReply({ tenantId: input.tenantId, phone: input.phone, contactName: input.contactName, body: input.body });
  if (built.reply && !built.handoff) return sendRetryReply(input, built.reply, built.intent);
  await sendHandoffWaitNotice(input.tenantId, input.conversationId); return { handled: true, reason: "handoff-espera" };
}
