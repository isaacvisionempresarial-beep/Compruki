import {
  needsBuyerNoteReview,
  orderDetailSectionHref,
  type StoreOrder,
} from "@/lib/store-order";
import type { PendingApproval } from "@/server/agent-central-types";

export function pendingBuyerNoteApprovals(orders: StoreOrder[]): PendingApproval[] {
  return orders
    .filter((order) => needsBuyerNoteReview(order))
    .slice(0, 8)
    .map((order) => ({
      id: `aviso-${order.id}`,
      kind: "pedido" as const,
      label: order.number,
      detail: `${order.customerName} · aviso del comprador sin leer (AG-07)`,
      href: orderDetailSectionHref(order.number, "pedido-entrega"),
      actionable: false,
    }));
}

export function pendingAttentionApprovals(orders: StoreOrder[]): PendingApproval[] {
  return orders
    .filter((order) => order.status === "pendiente_confirmacion" || order.status === "incidencia")
    .slice(0, 8)
    .map((order) => ({
      id: order.id,
      kind: "pedido" as const,
      label: order.number,
      detail:
        order.status === "incidencia"
          ? `${order.customerName} · incidencia (AG-09)`
          : `${order.customerName} · pendiente de confirmación`,
      href:
        order.status === "incidencia"
          ? orderDetailSectionHref(order.number, "pedido-posventa")
          : orderDetailSectionHref(order.number, "pedido-herramientas"),
      actionable: false,
    }));
}
