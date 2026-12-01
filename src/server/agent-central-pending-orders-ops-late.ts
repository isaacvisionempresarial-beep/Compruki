import { readyToCollect, readyToDeliver, type StoreOrder } from "@/lib/store-order";
import type { PendingApproval } from "@/server/agent-central-types";
import { mapPendingOrderApprovals } from "@/server/agent-central-pending-orders-ops-map";

export function pendingDeliverApprovals(orders: StoreOrder[]): PendingApproval[] {
  return mapPendingOrderApprovals(
    orders,
    readyToDeliver,
    "ent",
    (order) => `${order.customerName} · en transporte · anotar entrega a mano`,
    "pedido-herramientas",
  );
}

export function pendingCollectApprovals(orders: StoreOrder[]): PendingApproval[] {
  return mapPendingOrderApprovals(
    orders,
    readyToCollect,
    "cob",
    (order) => `${order.customerName} · entregado sin cobro anotado`,
    "pedido-herramientas",
  );
}
