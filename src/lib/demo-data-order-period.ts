import {
  REFERENCE_DATE,
  type Period,
} from "@/lib/demo-data-constants";
import { ORDERS, type DemoOrder } from "@/lib/demo-data-order-model";

export function daysBeforeReference(iso: string) {
  const reference = Date.parse(`${REFERENCE_DATE}T00:00:00-05:00`);
  const current = Date.parse(`${iso}T00:00:00-05:00`);
  return Math.round((reference - current) / 86_400_000);
}

export function relativeDay(iso: string) {
  const days = daysBeforeReference(iso);
  if (days === 0) return "Hoy";
  if (days === 1) return "Ayer";
  return `Hace ${days} días`;
}

export function ordersInPeriod(period: Period) {
  const maxDays = period === "hoy" ? 0 : period === "7d" ? 6 : 29;
  return ORDERS.filter((order: DemoOrder) => {
    const days = daysBeforeReference(order.placedAt);
    return days >= 0 && days <= maxDays;
  }).sort((a, b) => b.placedAt.localeCompare(a.placedAt) || b.number.localeCompare(a.number));
}
