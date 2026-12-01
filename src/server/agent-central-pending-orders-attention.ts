import { needsBuyerNoteReview, orderDetailSectionHref, type StoreOrder } from "@/lib/store-order";
import type { PendingApproval } from "@/server/agent-central-types";

export { pendingAttentionApprovals } from "@/server/agent-central-pending-orders-attention-list";

export function pendingBuyerNoteApprovals(orders: StoreOrder[]): PendingApproval[] {
  return orders
    .filter((order) => needsBuyerNoteReview(order))
    .slice(0, 8)
    .map((order) => ({
      id: `aviso-${order.id}`,
      kind: "pedido" as const, label: order.number,
      detail: `${order.customerName} · aviso del comprador sin leer (AG-07)`,
      href: orderDetailSectionHref(order.number, "pedido-entrega"),
      actionable: false,
    }));
}
