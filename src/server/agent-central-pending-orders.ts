import {
  needsBuyerNoteReview,
  orderDetailSectionHref,
  readyToCollect,
  readyToDeliver,
  readyToDispatch,
  readyToPrepare,
  type StoreOrder,
} from "@/lib/store-order";
import type { PendingApproval } from "@/server/agent-central-types";

/** Pedidos que AG-01 muestra en la bandeja (atención + colas de operación). */
export function pendingOrderApprovals(orders: StoreOrder[]): PendingApproval[] {
  const buyerNotes = orders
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

  const attention = orders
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

  const prepare = orders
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

  const dispatch = orders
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

  const deliver = orders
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

  const collect = orders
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

  return [...buyerNotes, ...attention, ...prepare, ...dispatch, ...deliver, ...collect];
}