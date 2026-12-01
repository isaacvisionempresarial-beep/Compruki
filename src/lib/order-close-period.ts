/** Períodos, frases y filtros por ventana temporal. */
import type { Period } from "@/lib/demo-data";
import type { CloseBasis, OrderSpan } from "@/lib/order-close-types";

export { dateInSpan, orderTouchedInSpan, ordersInSpan, storeOrdersInPeriod } from "@/lib/order-close-period-filters";
export { widerPeriodWithResults } from "@/lib/order-close-period-wider";

export function periodPhrase(period: Period) {
  if (period === "hoy") return "hoy";
  if (period === "7d") return "los últimos 7 días";
  return "los últimos 30 días";
}

export function spanPhrase(span: OrderSpan) {
  if (span === "todo") return "todos los pedidos";
  return periodPhrase(span);
}

export function closePhrase(period: Period, basis: CloseBasis = "creados") {
  const when = periodPhrase(period);
  if (basis === "movidos") return `movimientos de ${when}`;
  return when === "hoy" ? "pedidos creados hoy" : `pedidos creados en ${when}`;
}

export function closeSpanPhrase(span: OrderSpan, basis: CloseBasis = "creados") {
  if (span === "todo") return "todos los pedidos";
  return closePhrase(span, basis);
}
