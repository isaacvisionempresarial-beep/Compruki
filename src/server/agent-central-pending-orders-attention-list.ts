import { orderDetailSectionHref, type StoreOrder } from "@/lib/store-order";
import type { PendingApproval } from "@/server/agent-central-types";

export function pendingAttentionApprovals(orders: StoreOrder[]): PendingApproval[] {
  return orders
    .filter((order) => order.status === "pendiente_confirmacion" || order.status === "incidencia")
    .slice(0, 8)
    .map((order) => ({
      id: order.id,
      kind: "pedido" as const, label: order.number,
      detail:
        order.status === "incidencia"
          ? `${order.customerName} · incidencia (AG-09)`
          : `${order.customerName} · pendiente de confirmación`,
      href: orderDetailSectionHref(order.number, order.status === "incidencia" ? "pedido-posventa" : "pedido-herramientas"),
      actionable: false,
    }));
}
