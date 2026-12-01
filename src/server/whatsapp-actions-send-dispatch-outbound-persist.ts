import { insertWhatsAppMessage } from "@/server/whatsapp/connection";

export async function persistTestOutbound(input: {
  tenantId: string;
  actorName: string;
  phone: string;
  messageId: string;
  storedBody: string;
  messageType: string;
}) {
  await insertWhatsAppMessage(input.tenantId, {
    waMessageId: input.messageId,
    direction: "outbound",
    phone: input.phone,
    body: input.storedBody,
    messageType: input.messageType,
    deliveryStatus: "sent",
    createdBy: input.actorName,
  });
}
