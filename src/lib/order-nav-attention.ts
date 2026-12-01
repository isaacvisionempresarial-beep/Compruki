import {
  orderDetailSectionHref,
  syncFocusHref,
  type OrderDetailSectionId,
} from "@/lib/order-nav-sections";

/** Colas de «Por atender» cuyo siguiente paso es anotar el número en Sincronización. */
export function attentionQueueOpensSync(queueId: string) {
  return queueId === "cola-numero-dropi" || queueId === "cola-numero-cerrado";
}

/** Enlace del siguiente paso en «Por atender» (ancla del pedido o Sincronización). */
export function attentionQueueOrderHref(queueId: string, orderNumber: string) {
  if (attentionQueueOpensSync(queueId)) return syncFocusHref(orderNumber);

  const sectionByQueue: Record<string, OrderDetailSectionId> = {
    "cola-preparacion": "pedido-preparar",
    "cola-motivo": "pedido-avisos",
    "cola-devolucion": "pedido-avisos",
    "cola-aviso": "pedido-avisos",
    "cola-aviso-comprador": "pedido-entrega",
    "cola-resolver": "pedido-posventa",
    "cola-talla": "pedido-productos",
    "cola-departamento": "pedido-entrega",
    "cola-departamento-cerrado": "pedido-entrega",
    "cola-despacho": "pedido-herramientas",
    "cola-entrega": "pedido-herramientas",
    "cola-cobro": "pedido-herramientas",
    "cola-flete-devolucion": "pedido-herramientas",
    "cola-costo": "pedido-herramientas",
    "cola-costo-hoy": "pedido-herramientas",
    "cola-confirmar": "pedido-herramientas",
  };

  const section = sectionByQueue[queueId] ?? "pedido-herramientas";
  return orderDetailSectionHref(orderNumber, section);
}
