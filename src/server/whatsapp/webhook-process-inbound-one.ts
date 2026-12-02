import { extractInboundBody } from "@/server/whatsapp/webhook-extract";
import { afterInboundMessageStored } from "@/server/whatsapp/webhook-process-inbound-one-side";
import { insertInboundWebhookMessage } from "@/server/whatsapp/webhook-process-inbound-one-insert";
import type { WebhookMessage, WebhookValue } from "@/server/whatsapp/webhook-process-inbound-one-types";
export async function processOneWebhookInboundMessage(tenantId: string, inboundValue: WebhookValue, message: WebhookMessage): Promise<boolean> {
  if (!message.id || !message.from) return false;
  const fromPhone = message.from; const extracted = extractInboundBody(message);
  if (!extracted) return false;
  const contactName = inboundValue.contacts?.find((c) => c.wa_id === fromPhone)?.profile?.name?.trim() || "";
  const rowId = await insertInboundWebhookMessage(tenantId, message.id, fromPhone, contactName, extracted);
  await afterInboundMessageStored({ tenantId, rowId, fromPhone, contactName, body: extracted.body, mediaId: extracted.mediaId }); return true;
}
