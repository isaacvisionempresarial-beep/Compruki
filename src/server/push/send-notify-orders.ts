import { notifyPanelPush } from "@/server/push/send-core";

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
