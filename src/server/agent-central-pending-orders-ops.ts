import {
  orderDetailSectionHref,
  readyToCollect,
  readyToDeliver,
  readyToDispatch,
  readyToPrepare,
  type StoreOrder,
} from "@/lib/store-order";
import type { PendingApproval } from "@/server/agent-central-types";

export function pendingPrepareApprovals(orders: StoreOrder[]): PendingApproval[] {
  return orders
    .filter((order) => readyToPrepare(order))
    .slice(0, 8)
    .map((order) => ({
      id: `prep-${order.id}`,
      kind: "pedido" as const,
      label: order.number,
      detail: `${order.customerName} · listo para preparar (AG-06) · no envía al proveedor`,
      href: orderDetailSectionHref(order.number, "pedido-preparar"),
      actionable: false,
    }));
}

export function pendingDispatchApprovals(orders: StoreOrder[]): PendingApproval[] {
  return orders
    .filter((order) => readyToDispatch(order))
    .slice(0, 8)
    .map((order) => ({
      id: `desp-${order.id}`,
      kind: "pedido" as const,
      label: order.number,
      detail: `${order.customerName} · listo para despachar · a mano, sin guía Dropi`,
      href: orderDetailSectionHref(order.number, "pedido-herramientas"),
      actionable: false,
    }));
}

export function pendingDeliverApprovals(orders: StoreOrder[]): PendingApproval[] {
  return orders
    .filter((order) => readyToDeliver(order))
    .slice(0, 8)
    .map((order) => ({
      id: `ent-${order.id}`,
      kind: "pedido" as const,
      label: order.number,
      detail: `${order.customerName} · en transporte · anotar entrega a mano`,
      href: orderDetailSectionHref(order.number, "pedido-herramientas"),
      actionable: false,
    }));
}

export function pendingCollectApprovals(orders: StoreOrder[]): PendingApproval[] {
  return orders
    .filter((order) => readyToCollect(order))
    .slice(0, 8)
    .map((order) => ({
      id: `cob-${order.id}`,
      kind: "pedido" as const,
      label: order.number,
      detail: `${order.customerName} · entregado sin cobro anotado`,
      href: orderDetailSectionHref(order.number, "pedido-herramientas"),
      actionable: false,
    }));
}
