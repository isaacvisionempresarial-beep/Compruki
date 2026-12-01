import { insertWhatsAppMessage } from "@/server/whatsapp/connection";
import { extractInboundBody } from "@/server/whatsapp/webhook-extract";
import type { WebhookPayload } from "@/server/whatsapp/webhook-types";
import { afterInboundMessageStored } from "@/server/whatsapp/webhook-process-inbound-one-side";

type WebhookValue = NonNullable<
  NonNullable<NonNullable<WebhookPayload["entry"]>[number]["changes"]>[number]["value"]
>;
type WebhookMessage = NonNullable<WebhookValue["messages"]>[number];

export async function processOneWebhookInboundMessage(
  tenantId: string,
  inboundValue: WebhookValue,
  message: WebhookMessage,
): Promise<boolean> {
  if (!message.id || !message.from) return false;
  const fromPhone = message.from;
  const extracted = extractInboundBody(message);
  if (!extracted) return false;
  const contactName =
    inboundValue.contacts?.find((c) => c.wa_id === fromPhone)?.profile?.name?.trim() || "";
  const rowId = await insertWhatsAppMessage(tenantId, {
    waMessageId: message.id,
    direction: "inbound",
    phone: fromPhone,
    contactName,
    body: extracted.body,
    messageType: extracted.messageType,
    deliveryStatus: "received",
    deliveryDetail: extracted.mediaId ? `media:${extracted.mediaId}` : "",
  });
  await afterInboundMessageStored({
    tenantId,
    rowId,
    fromPhone,
    contactName,
    body: extracted.body,
    mediaId: extracted.mediaId,
  });
  return true;
}
