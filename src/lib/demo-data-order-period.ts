import type { Period } from "@/lib/demo-data-constants";
import { ORDERS, type DemoOrder } from "@/lib/demo-data-order-model";
import { daysBeforeReference } from "@/lib/demo-data-order-days";

export { daysBeforeReference, relativeDay } from "@/lib/demo-data-order-days";

export function ordersInPeriod(period: Period) {
  const maxDays = period === "hoy" ? 0 : period === "7d" ? 6 : 29;
  return ORDERS.filter((order: DemoOrder) => {
    const days = daysBeforeReference(order.placedAt);
    return days >= 0 && days <= maxDays;
  }).sort((a, b) => b.placedAt.localeCompare(a.placedAt) || b.number.localeCompare(a.number));
}
