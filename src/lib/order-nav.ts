/** Rutas y anclas del panel de pedidos / sincronización. */

export function orderFocusId(number: string) {
  return `pedido-${number}`;
}

export function orderFocusHref(number: string) {
  return `/panel/pedidos/${encodeURIComponent(number)}`;
}

export type OrderDetailSectionId =
  | "pedido-resumen"
  | "pedido-lectura"
  | "pedido-preparar"
  | "pedido-mensaje"
  | "pedido-posventa"
  | "pedido-crm"
  | "pedido-herramientas"
  | "pedido-productos"
  | "pedido-entrega"
  | "pedido-dropi"
  | "pedido-avisos"
  | "pedido-historial";

export const ORDER_DETAIL_SECTION_IDS: readonly OrderDetailSectionId[] = [
  "pedido-resumen",
  "pedido-lectura",
  "pedido-preparar",
  "pedido-mensaje",
  "pedido-posventa",
  "pedido-crm",
  "pedido-herramientas",
  "pedido-productos",
  "pedido-entrega",
  "pedido-dropi",
  "pedido-avisos",
  "pedido-historial",
];

export function orderDetailSectionHref(number: string, section: OrderDetailSectionId) {
  return `${orderFocusHref(number)}#${section}`;
}

export function syncFocusHref(number: string) {
  return `/panel/sincronizacion/${encodeURIComponent(number)}`;
}

export type SyncSectionId = "sync-crear" | "sync-incidencia" | "sync-cerrado" | "cola-dropi" | "sync-anotados";

export const SYNC_SECTION_IDS: readonly SyncSectionId[] = [
  "sync-crear",
  "sync-incidencia",
  "sync-cerrado",
  "cola-dropi",
  "sync-anotados",
];

export function syncSectionHref(section: SyncSectionId = "sync-crear") {
  return `/panel/sincronizacion#${section}`;
}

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
