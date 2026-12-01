import { orderDetailSectionHref, type StoreOrder } from "@/lib/store-order";
import type { PendingApproval } from "@/server/agent-central-types";

export function mapPendingOrderApprovals(
  orders: StoreOrder[],
  filter: (order: StoreOrder) => boolean,
  idPrefix: string,
  detail: (order: StoreOrder) => string,
  section: Parameters<typeof orderDetailSectionHref>[1],
): PendingApproval[] {
  return orders
    .filter(filter)
    .slice(0, 8)
    .map((order) => ({
      id: `${idPrefix}-${order.id}`,
      kind: "pedido" as const,
      label: order.number,
      detail: detail(order),
      href: orderDetailSectionHref(order.number, section),
      actionable: false,
    }));
}
