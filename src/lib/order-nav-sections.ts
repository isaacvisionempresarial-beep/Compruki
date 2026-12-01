import type { OrderDetailSectionId } from "@/lib/order-nav-sections-ids";

export { ORDER_DETAIL_SECTION_IDS, type OrderDetailSectionId } from "@/lib/order-nav-sections-ids";

export function orderFocusId(number: string) {
  return `pedido-${number}`;
}

export function orderFocusHref(number: string) {
  return `/panel/pedidos/${encodeURIComponent(number)}`;
}

export function orderDetailSectionHref(number: string, section: OrderDetailSectionId) {
  return `${orderFocusHref(number)}#${section}`;
}

export {
  SYNC_SECTION_IDS,
  syncFocusHref,
  syncSectionHref,
  type SyncSectionId,
} from "@/lib/order-nav-sections-sync";
