import { bogotaNow } from "@/lib/catalog";
import type { Period } from "@/lib/demo-data";
import { dateInSpan } from "@/lib/order-close-date-span";
import type { CloseBasis, CloseOrder, OrderSpan } from "@/lib/order-close-types";

export { dateInSpan } from "@/lib/order-close-date-span";

export function storeOrdersInPeriod<T extends CloseOrder>(orders: T[], period: Period, today = bogotaNow().slice(0, 10)) {
  return orders.filter((order) => dateInSpan(order.createdAt, period, today));
}

export function orderTouchedInSpan(order: Pick<CloseOrder, "createdAt" | "history">, span: OrderSpan, today = bogotaNow().slice(0, 10)) {
  if (span === "todo") return true;
  if (dateInSpan(order.createdAt, span, today)) return true;
  return (order.history ?? []).some((event) => dateInSpan(event.at, span, today));
}

export function ordersInSpan<T extends CloseOrder>(orders: T[], span: OrderSpan, today = bogotaNow().slice(0, 10), basis: CloseBasis = "creados") {
  if (span === "todo") return orders;
  if (basis === "movidos") return orders.filter((order) => orderTouchedInSpan(order, span, today));
  return storeOrdersInPeriod(orders, span, today);
}
