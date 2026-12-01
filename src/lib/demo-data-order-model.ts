import type { OrderStatus } from "@/lib/demo-data-constants";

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
