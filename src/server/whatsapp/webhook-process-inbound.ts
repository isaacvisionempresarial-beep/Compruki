import { insertWhatsAppMessage } from "@/server/whatsapp/connection";
import { extractInboundBody } from "@/server/whatsapp/webhook-extract";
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
    // Bot AG-11: auto-respuesta sin bloquear el ACK a Meta.
    void (async () => {
      try {
        const { handleWhatsAppBotInbound, runWhatsAppBotMaintenance } = await import(
          "@/server/whatsapp-bot"
        );
        const { listInboxConversationsByPhones } = await import("@/server/whatsapp-inbox");
        const found = await listInboxConversationsByPhones(tenantId, [fromPhone]).catch(() => []);
        await handleWhatsAppBotInbound({
          tenantId,
          conversationId: found[0]?.id ?? null,
          phone: fromPhone,
          contactName,
          body: extracted.body,
        });
        await runWhatsAppBotMaintenance(tenantId, {
          reengageLimit: 5,
          handoffLimit: 8,
        });
      } catch {
        /* no tumba el webhook */
      }
    })();
    inbound += 1;
  }
  return inbound;
}