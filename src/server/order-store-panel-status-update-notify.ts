import type { StoreOrder } from "@/lib/store-order";

export function notifyOrderStatusSideEffects(
  order: StoreOrder,
  previousStatus: StoreOrder["status"],
  action: string,
) {
  if (order.status !== previousStatus) {
    void import("@/server/customer-mail")
      .then(({ notifyCustomerOrderStatus }) => notifyCustomerOrderStatus(order, previousStatus))
      .catch(() => undefined);
  }

  if (action === "incidencia" && order.status === "incidencia") {
    void import("@/server/tenant")
      .then(async ({ getPilotTenantId }) => {
        const { notifyOrderIncidenciaPush } = await import("@/server/push/send");
        const tenantId = await getPilotTenantId();
        await notifyOrderIncidenciaPush({
          tenantId,
          orderNumber: order.number,
          customerName: order.customerName,
          orderId: order.id,
        });
      })
      .catch(() => undefined);
  }
}
