import { notifyPanelPush, shouldThrottleWhatsApp } from "@/server/push/send-core";

export {
  notifyNewOrderPush,
  notifyOrderIncidenciaPush,
} from "@/server/push/send-notify-orders";

export async function notifyWhatsAppInboundPush(input: {
  tenantId: string;
  phone: string;
  contactName?: string;
  preview: string;
}) {
  if (await shouldThrottleWhatsApp(input.tenantId, input.phone)) {
    return { sent: 0, skipped: true as const };
  }
  const name = (input.contactName || "").trim() || input.phone;
  const preview = input.preview.trim().slice(0, 120) || "Mensaje nuevo";
  return notifyPanelPush(input.tenantId, {
    kind: "whatsapp_inbound",
    title: `WhatsApp · ${name}`,
    body: preview,
    url: `/panel/inbox?q=${encodeURIComponent(input.phone)}`,
    tag: `wa-${input.phone}`,
  });
}
