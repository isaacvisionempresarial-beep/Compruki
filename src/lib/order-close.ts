/** Períodos, resumen de cierre y resultados por producto. */

export type {
  CloseBasis,
  CloseOrder,
  OrderSpan,
  ProductResult,
  ProductSource,
  SizeCount,
} from "@/lib/order-close-types";

export {
  closePhrase,
  closeSpanPhrase,
  orderTouchedInSpan,
  ordersInSpan,
  periodPhrase,
  spanPhrase,
  storeOrdersInPeriod,
  widerPeriodWithResults,
} from "@/lib/order-close-period";

export { listedNumbers, orderCountPhrase, orderNumbers, summarizeStoreOrders } from "@/lib/order-close-summarize";

export { resultsByProduct } from "@/lib/order-close-products";