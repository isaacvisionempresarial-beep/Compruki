import {
  REFERENCE_DATE,
  type OrderStatus,
  type Period,
} from "@/lib/demo-data-constants";

export type DemoOrder = {
  id: string;
  number: string;
  customer: string;
  city: string;
  placedAt: string;
  status: OrderStatus;
  collected: boolean;
  product: string;
  quantity: number;
  unitPrice: number;
  unitCost: number;
  shipping: number;
  commissions: number;
  attention: string | null;
};

/** Pedidos ficticios de muestra. Vacío: las pruebas salen de pedidos reales de la tienda. */
export const ORDERS: DemoOrder[] = [];

export function saleTotal(order: DemoOrder) {
  return order.unitPrice * order.quantity;
}

export function productCost(order: DemoOrder) {
  return order.unitCost * order.quantity;
}

export function estimatedMargin(order: DemoOrder) {
  return saleTotal(order) - productCost(order) - order.shipping - order.commissions;
}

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
  return ORDERS.filter((order) => {
    const days = daysBeforeReference(order.placedAt);
    return days >= 0 && days <= maxDays;
  }).sort((a, b) => b.placedAt.localeCompare(a.placedAt) || b.number.localeCompare(a.number));
}
