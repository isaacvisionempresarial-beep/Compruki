import type { StoreOrder } from "@/lib/store-order";

export function scheduleNewOrderPush(order: StoreOrder) {
  void import("@/server/tenant")
    .then(async ({ getPilotTenantId }) => {
      const { notifyNewOrderPush } = await import("@/server/push/send");
      const { formatCop } = await import("@/lib/format");
      await notifyNewOrderPush({
        tenantId: await getPilotTenantId(),
        orderNumber: order.number,
        customerName: order.customerName,
        totalLabel: formatCop(order.total),
        orderId: order.id,
      });
    })
    .catch(() => undefined);
  void import("@/server/followups-pipeline-order")
    .then(({ schedulePipelineOnOrderPlaced }) => schedulePipelineOnOrderPlaced(order))
    .catch(() => undefined);
}
