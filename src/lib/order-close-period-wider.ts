import { bogotaNow } from "@/lib/catalog";
import type { Period } from "@/lib/demo-data";
import type { SizeGuide } from "@/lib/order-size";
import type { CloseBasis, CloseOrder } from "@/lib/order-close-types";
import { resultsByProduct } from "@/lib/order-close-products";
import { ordersInSpan } from "@/lib/order-close-period-filters";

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
