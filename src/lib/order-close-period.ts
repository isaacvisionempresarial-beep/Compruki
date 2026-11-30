/** Períodos, frases y filtros por ventana temporal. */
import { bogotaNow } from "@/lib/catalog";
import type { Period } from "@/lib/demo-data";
import type { SizeGuide } from "@/lib/order-size";
import type { CloseBasis, CloseOrder, OrderSpan } from "@/lib/order-close-types";
import { resultsByProduct } from "@/lib/order-close-products";
import { ordersInSpan } from "@/lib/order-close-period-filters";

export { dateInSpan, orderTouchedInSpan, ordersInSpan, storeOrdersInPeriod } from "@/lib/order-close-period-filters";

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

const RESULT_PERIODS: Period[] = ["hoy", "7d", "30d"];

export function widerPeriodWithResults<T extends CloseOrder>(
  orders: T[],
  period: Period,
  guides: SizeGuide[] = [],
  today = bogotaNow().slice(0, 10),
  basis: CloseBasis = "creados",
) {
  const start = RESULT_PERIODS.indexOf(period);
  for (const candidate of RESULT_PERIODS.slice(start + 1)) {
    if (resultsByProduct(ordersInSpan(orders, candidate, today, basis), guides).length > 0) return candidate;
  }
  return null;
}