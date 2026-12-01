import {
  readyToCollect,
  readyToDeliver,
  readyToDispatch,
  readyToPrepare,
  type StoreOrder,
} from "@/lib/store-order";
import type { PendingApproval } from "@/server/agent-central-types";
import { mapPendingOrderApprovals } from "@/server/agent-central-pending-orders-ops-map";

export function pendingPrepareApprovals(orders: StoreOrder[]): PendingApproval[] {
  return mapPendingOrderApprovals(
    orders,
    readyToPrepare,
    "prep",
    (order) => `${order.customerName} · listo para preparar (AG-06) · no envía al proveedor`,
    "pedido-preparar",
  );
}

export function pendingDispatchApprovals(orders: StoreOrder[]): PendingApproval[] {
  return mapPendingOrderApprovals(
    orders,
    readyToDispatch,
    "desp",
    (order) => `${order.customerName} · listo para despachar · a mano, sin guía Dropi`,
    "pedido-herramientas",
  );
}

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
