/** Re-exports de fulfillment core. */
export type {
  CloseBasis, LineEdit, OrderDetailSectionId, OrderSpan, ProductResult, ProductSource, SizeCatalog, SizeCount,
  SyncSectionId,
} from "@/lib/store-order-fulfillment";
export {
  actionsFor, attentionQueueOpensSync, attentionQueueOrderHref, attentionRowCopyText, attentionSheetText,
  closePhrase, closeSheetText, closeSpanPhrase, customerDeliveryPreviewText, dispatchSheetOrders,
  dispatchSheetText, dropiHandoffText, ORDER_DETAIL_SECTION_IDS, orderDetailSectionHref, orderFocusHref,
  orderFocusId, ordersInSpan, orderTouchedInSpan, orderTotal, periodPhrase, resultsByProduct, samePhoneMatches,
  spanPhrase, storeOrdersInPeriod, summarizeStoreOrders, SYNC_SECTION_IDS, syncFocusHref, syncSectionHref,
  validateInternalNote, validateLineEdits, validateProviderRef, widerPeriodWithResults,
} from "@/lib/store-order-fulfillment";
