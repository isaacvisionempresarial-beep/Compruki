import { notifyPanelPush, shouldThrottleWhatsApp } from "@/server/push/send-core";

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

export function notifyNewOrderPush(input: {
  tenantId: string;
  orderNumber: string;
  customerName: string;
  totalLabel: string;
  orderId: string;
}) {
  return notifyPanelPush(input.tenantId, {
    kind: "order_new",
    title: `Nuevo pedido · #${input.orderNumber}`,
    body: `${input.customerName} · ${input.totalLabel}`,
    url: `/panel/pedidos?q=${encodeURIComponent(input.orderNumber)}`,
    tag: `order-${input.orderId}`,
  });
}

export function notifyOrderIncidenciaPush(input: {
  tenantId: string;
  orderNumber: string;
  customerName: string;
  orderId: string;
  excludeUserId?: string;
}) {
  return notifyPanelPush(
    input.tenantId,
    {
      kind: "order_incidencia",
      title: `Incidencia · #${input.orderNumber}`,
      body: input.customerName || "Pedido en incidencia",
      url: `/panel/pedidos?q=${encodeURIComponent(input.orderNumber)}`,
      tag: `incidencia-${input.orderId}`,
    },
    { excludeUserId: input.excludeUserId },
  );
}