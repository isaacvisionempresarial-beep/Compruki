import { scheduleWhatsAppBotInbound } from "@/server/whatsapp/webhook-process-inbound-bot";
import { prefetchInboxMediaFromMeta } from "@/server/whatsapp-inbox-media";
import { ensureLeadFromInbound } from "@/server/followups";

export async function afterInboundMessageStored(input: {
  tenantId: string;
  rowId: string | null;
  fromPhone: string;
  contactName: string;
  body: string;
  mediaId?: string;
}) {
  if (input.rowId && input.mediaId) {
    void prefetchInboxMediaFromMeta(input.tenantId, input.rowId, input.mediaId);
  }
  await ensureLeadFromInbound({
    tenantId: input.tenantId,
    phone: input.fromPhone,
    customerName: input.contactName,
    preview: input.body,
  }).catch(() => undefined);
  void import("@/server/push/send")
    .then(({ notifyWhatsAppInboundPush }) =>
      notifyWhatsAppInboundPush({
        tenantId: input.tenantId,
        phone: input.fromPhone,
        contactName: input.contactName,
        preview: input.body,
      }),
    )
    .catch(() => undefined);
  scheduleWhatsAppBotInbound({
    tenantId: input.tenantId,
    fromPhone: input.fromPhone,
    contactName: input.contactName,
    body: input.body,
  });
}
