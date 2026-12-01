/** Re-exporta cierre, copias, hojas, líneas y navegación de pedido. */

export type { CloseBasis, OrderSpan, ProductResult, ProductSource, SizeCount } from "@/lib/order-close";
export {
  closePhrase,
  closeSpanPhrase,
  ordersInSpan,
  orderTouchedInSpan,
  periodPhrase,
  resultsByProduct,
  spanPhrase,
  storeOrdersInPeriod,
  summarizeStoreOrders,
  widerPeriodWithResults,
} from "@/lib/order-close";

export {
  customerDeliveryPreviewText,
  dispatchSheetOrders,
  dispatchSheetText,
  dropiHandoffText,
  orderTotal,
} from "@/lib/order-copy";

export {
  attentionRowCopyText,
  attentionSheetText,
  closeSheetText,
} from "@/lib/order-sheets";

export type { LineEdit, SizeCatalog } from "@/lib/order-line-edits";
export {
  actionsFor,
  samePhoneMatches,
  validateInternalNote,
  validateLineEdits,
  validateProviderRef,
} from "@/lib/order-line-edits";

export {
  attentionQueueOpensSync,
  attentionQueueOrderHref,
  ORDER_DETAIL_SECTION_IDS,
  orderDetailSectionHref,
  orderFocusHref,
  orderFocusId,
  SYNC_SECTION_IDS,
  syncFocusHref,
  syncSectionHref,
  type OrderDetailSectionId,
  type SyncSectionId,
} from "@/lib/order-nav";