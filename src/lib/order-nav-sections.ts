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
