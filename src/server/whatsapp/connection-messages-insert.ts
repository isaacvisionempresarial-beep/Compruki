import { upsertWhatsAppConversation } from "@/server/whatsapp/connection-messages-conversation";
import { upsertWhatsAppMessageRow } from "@/server/whatsapp/connection-messages-insert-upsert";

export async function insertWhatsAppMessage(
  tenantId: string,
  input: {
    waMessageId: string;
    direction: "inbound" | "outbound";
    phone: string;
    contactName?: string;
    body: string;
    messageType?: string;
    deliveryStatus?: string;
    deliveryDetail?: string;
    createdBy?: string;
  },
): Promise<string | null> {
  const isStatus = (input.messageType ?? "text") === "status";
  const conversationId = isStatus
    ? null
    : await upsertWhatsAppConversation(tenantId, {
        phone: input.phone,
        contactName: input.contactName,
        preview: input.body,
        direction: input.direction,
        bumpUnread: input.direction === "inbound",
      });

  return upsertWhatsAppMessageRow(tenantId, input, conversationId);
}
