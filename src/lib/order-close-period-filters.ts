import { bogotaNow } from "@/lib/catalog";
import type { Period } from "@/lib/demo-data";
import type { CloseBasis, CloseOrder, OrderSpan } from "@/lib/order-close-types";

export function dateInSpan(iso: string, span: Period, today: string) {
  const todayMs = Date.parse(`${today}T00:00:00-05:00`);
  const ms = Date.parse(`${iso.slice(0, 10)}T00:00:00-05:00`);
  if (Number.isNaN(todayMs) || Number.isNaN(ms)) return false;
  const days = Math.round((todayMs - ms) / 86_400_000);
  const maxDays = span === "hoy" ? 0 : span === "7d" ? 6 : 29;
  return days >= 0 && days <= maxDays;
}

export function storeOrdersInPeriod<T extends CloseOrder>(orders: T[], period: Period, today = bogotaNow().slice(0, 10)) {
  return orders.filter((order) => dateInSpan(order.createdAt, period, today));
}

export function orderTouchedInSpan(
  order: Pick<CloseOrder, "createdAt" | "history">,
  span: OrderSpan,
  today = bogotaNow().slice(0, 10),
) {
  if (span === "todo") return true;
  if (dateInSpan(order.createdAt, span, today)) return true;
  return (order.history ?? []).some((event) => dateInSpan(event.at, span, today));
}

export function ordersInSpan<T extends CloseOrder>(
  orders: T[],
  span: OrderSpan,
  today = bogotaNow().slice(0, 10),
  basis: CloseBasis = "creados",
) {
  if (span === "todo") return orders;
  if (basis === "movidos") return orders.filter((order) => orderTouchedInSpan(order, span, today));
  return storeOrdersInPeriod(orders, span, today);
}