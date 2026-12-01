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

export {
  SYNC_SECTION_IDS,
  syncFocusHref,
  syncSectionHref,
  type SyncSectionId,
} from "@/lib/order-nav-sections-sync";
