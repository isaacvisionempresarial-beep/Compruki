/** Re-exporta cierre, copias, hojas, líneas y navegación de pedido. */

export type { CloseBasis, OrderSpan, ProductResult, ProductSource, SizeCount } from "@/lib/order-close";
export {
  closePhrase, closeSpanPhrase, ordersInSpan, orderTouchedInSpan, periodPhrase, resultsByProduct, spanPhrase,
  storeOrdersInPeriod, summarizeStoreOrders, widerPeriodWithResults,
} from "@/lib/order-close";

export { customerDeliveryPreviewText, dispatchSheetOrders, dispatchSheetText, dropiHandoffText, orderTotal } from "@/lib/order-copy";
export { attentionRowCopyText, attentionSheetText, closeSheetText } from "@/lib/order-sheets";
export * from "@/lib/store-order-fulfillment-lines";
