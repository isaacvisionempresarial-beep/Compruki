import { insertWhatsAppMessage } from "@/server/whatsapp/connection";
import type { ExtractedInbound } from "@/server/whatsapp/webhook-process-inbound-one-types";
export function insertInboundWebhookMessage(tenantId: string, waMessageId: string, phone: string, contactName: string, extracted: ExtractedInbound) {
  return insertWhatsAppMessage(tenantId, {
    waMessageId, direction: "inbound", phone, contactName, body: extracted.body, messageType: extracted.messageType,
    deliveryStatus: "received", deliveryDetail: extracted.mediaId ? `media:${extracted.mediaId}` : "",
  });
}
