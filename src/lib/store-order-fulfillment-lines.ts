/** Re-exporta líneas de pedido y navegación de pedido. */

export type { LineEdit, SizeCatalog } from "@/lib/order-line-edits";
export { actionsFor, samePhoneMatches, validateInternalNote, validateLineEdits, validateProviderRef } from "@/lib/order-line-edits";

export {
  attentionQueueOpensSync, attentionQueueOrderHref, ORDER_DETAIL_SECTION_IDS, orderDetailSectionHref,
  orderFocusHref, orderFocusId, SYNC_SECTION_IDS, syncFocusHref, syncSectionHref, type OrderDetailSectionId,
  type SyncSectionId,
} from "@/lib/order-nav";
