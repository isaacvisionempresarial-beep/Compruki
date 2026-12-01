import { insertWhatsAppMessage } from "@/server/whatsapp/connection";
import { extractInboundBody } from "@/server/whatsapp/webhook-extract";
import { scheduleWhatsAppBotInbound } from "@/server/whatsapp/webhook-process-inbound-bot";
import type { WebhookPayload } from "@/server/whatsapp/webhook-types";
import { prefetchInboxMediaFromMeta } from "@/server/whatsapp-inbox-media";
import { ensureLeadFromInbound } from "@/server/followups";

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
  if (rowId && extracted.mediaId) {
    void prefetchInboxMediaFromMeta(tenantId, rowId, extracted.mediaId);
  }
  await ensureLeadFromInbound({
    tenantId,
    phone: fromPhone,
    customerName: contactName,
    preview: extracted.body,
  }).catch(() => undefined);
  void import("@/server/push/send")
    .then(({ notifyWhatsAppInboundPush }) =>
      notifyWhatsAppInboundPush({
        tenantId,
        phone: fromPhone,
        contactName,
        preview: extracted.body,
      }),
    )
    .catch(() => undefined);
  scheduleWhatsAppBotInbound({
    tenantId,
    fromPhone,
    contactName,
    body: extracted.body,
  });
  return true;
}
