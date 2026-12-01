import { insertWhatsAppMessage, updateWhatsAppDelivery } from "@/server/whatsapp/connection";
import type { WebhookPayload } from "@/server/whatsapp/webhook-types";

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
    const error = status.errors?.[0];
    let detail = error?.error_data?.details || error?.message || error?.title || "";
    if (error?.code === 131047) {
      detail = "Ventana de 24 h cerrada; usa una plantilla aprobada.";
    }
    if (error?.code === 131042) {
      detail = "Configura país, moneda y método de pago en Meta Business.";
    }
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

export function formatTemplateStatusNote(
  change: NonNullable<NonNullable<WebhookPayload["entry"]>[number]["changes"]>[number],
): string | null {
  const value = change.value;
  if (change.field !== "message_template_status_update" || !value?.message_template_name) return null;
  const event = String(value.event || "UPDATE").toUpperCase();
  const name = String(value.message_template_name);
  const language = String(value.message_template_language || "");
  const reason = String(value.reason || "").trim();
  return `Plantilla ${name}${language ? ` (${language})` : ""} → ${event}${
    reason && reason !== "NONE" ? `: ${reason}` : ""
  }`;
}

export function isTemplateStatusChange(
  change: NonNullable<NonNullable<WebhookPayload["entry"]>[number]["changes"]>[number],
): boolean {
  return change.field === "message_template_status_update" && Boolean(change.value?.message_template_name);
}