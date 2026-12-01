import { insertWhatsAppMessage, updateWhatsAppDelivery } from "@/server/whatsapp/connection";
import type { WebhookPayload } from "@/server/whatsapp/webhook-types";
import { deliveryStatusDetail } from "@/server/whatsapp/webhook-process-statuses-detail";

export {
  formatTemplateStatusNote,
  isTemplateStatusChange,
} from "@/server/whatsapp/webhook-process-statuses-template";

export async function processWebhookDeliveryStatuses(
  tenantId: string,
  statuses: NonNullable<
    NonNullable<NonNullable<WebhookPayload["entry"]>[number]["changes"]>[number]["value"]
  >["statuses"],
): Promise<number> {
  let count = 0;
  for (const status of statuses || []) {
    if (!status.id || !status.status) continue;
    if (!["sent", "delivered", "read", "failed"].includes(status.status)) continue;
    const detail = deliveryStatusDetail(status.errors?.[0]);
    const updated = await updateWhatsAppDelivery(tenantId, status.id, status.status, detail);
    if (!updated) {
      // Envío fuera del panel (p. ej. Meta): rastro en Actividad, no ensucia el Inbox.
      await insertWhatsAppMessage(tenantId, {
        waMessageId: status.id,
        direction: "outbound",
        phone: status.recipient_id || "",
        body: `Estado Meta: ${status.status}${detail ? ` · ${detail}` : ""}`,
        messageType: "status",
        deliveryStatus: status.status,
        deliveryDetail: detail,
        createdBy: "meta-webhook",
      });
    }
    count += 1;
  }
  return count;
}
