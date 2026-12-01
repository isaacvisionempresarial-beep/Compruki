import { insertWhatsAppMessage } from "@/server/whatsapp/connection";
import { extractInboundBody } from "@/server/whatsapp/webhook-extract";
import { scheduleWhatsAppBotInbound } from "@/server/whatsapp/webhook-process-inbound-bot";
import type { WebhookPayload } from "@/server/whatsapp/webhook-types";
import { prefetchInboxMediaFromMeta } from "@/server/whatsapp-inbox-media";
import { ensureLeadFromInbound } from "@/server/followups";

type WebhookValue = NonNullable<
  NonNullable<NonNullable<WebhookPayload["entry"]>[number]["changes"]>[number]["value"]
>;

export async function processWebhookInboundMessages(
  tenantId: string,
  value: WebhookValue | undefined,
): Promise<number> {
  if (!value) return 0;
  const inboundValue: WebhookValue = value;
  let inbound = 0;
  for (const message of inboundValue.messages || []) {
    if (!message.id || !message.from) continue;
    const fromPhone = message.from;
    const extracted = extractInboundBody(message);
    if (!extracted) continue;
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
      // Sin migración: el media_id de Meta vive en delivery_detail.
      deliveryDetail: extracted.mediaId ? `media:${extracted.mediaId}` : "",
    });
    if (rowId && extracted.mediaId) {
      // No await: el webhook responde rápido; el cache corre en paralelo.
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
    inbound += 1;
  }
  return inbound;
}
