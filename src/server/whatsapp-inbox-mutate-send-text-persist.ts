import { insertWhatsAppMessage } from "@/server/whatsapp/connection";
import { markConversationRead } from "@/server/whatsapp-inbox-mutate-read";

export async function persistOutboundInboxText(input: {
  tenantId: string;
  conversationId: string;
  messageId: string;
  phone: string;
  contactName: string;
  body: string;
  actorName: string;
}): Promise<string> {
  if (input.actorName.trim() && input.actorName.trim() !== "Bot Compruki") {
    const { markHumanTookOverWhatsApp } = await import("@/server/whatsapp-bot");
    await markHumanTookOverWhatsApp(input.tenantId, input.conversationId).catch(() => undefined);
  }

  await insertWhatsAppMessage(input.tenantId, {
    waMessageId: input.messageId,
    direction: "outbound",
    phone: input.phone,
    contactName: input.contactName,
    body: input.body,
    messageType: "text",
    deliveryStatus: "sent",
    createdBy: input.actorName,
  });
  await markConversationRead(input.tenantId, input.conversationId);
  return input.messageId;
}
