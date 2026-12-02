import { normalizeWaPhone } from "@/server/whatsapp/connection";
import { getInboxConversation } from "@/server/whatsapp-inbox-read";
import { assertCustomerServiceWindow } from "@/server/whatsapp-inbox-mutate-read";
import { deliverWhatsAppText, validateInboxTextBody } from "@/server/whatsapp-inbox-mutate-send-text-deliver";
import { persistOutboundInboxText } from "@/server/whatsapp-inbox-mutate-send-text-persist";

export async function sendInboxText(input: { tenantId: string; conversationId: string; body: string; actorName: string }) {
  const body = validateInboxTextBody(input.body);
  const conversation = await getInboxConversation(input.tenantId, input.conversationId); if (!conversation) throw new Error("Conversación no encontrada.");
  const phone = normalizeWaPhone(conversation.phone); if (!phone) throw new Error("Teléfono de la conversación inválido.");
  await assertCustomerServiceWindow(input.tenantId, input.conversationId);
  const messageId = await deliverWhatsAppText(phone, body);
  return persistOutboundInboxText({ tenantId: input.tenantId, conversationId: input.conversationId, messageId, phone, contactName: conversation.contactName, body, actorName: input.actorName });
}
