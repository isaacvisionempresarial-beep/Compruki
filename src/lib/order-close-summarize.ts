import type { OrderStatus } from "@/lib/demo-data";
import type { CloseOrder } from "@/lib/order-close-types";
import { buildStoreOrderSummary } from "@/lib/order-close-summarize-result";

export { orderNumbers } from "@/lib/order-close-summarize-helpers";
export { listedNumbers, orderCountPhrase } from "@/lib/order-close-summarize-phrases";

const CONFIRMED: OrderStatus[] = ["confirmado", "en_preparacion", "en_transporte", "entregado"];

export function summarizeStoreOrders(orders: CloseOrder[]) {
  const active = orders.filter((order) => order.status !== "cancelado" && order.status !== "devuelto");
  const confirmed = active.filter((order) => CONFIRMED.includes(order.status));
  const delivered = active.filter((order) => order.status === "entregado");
  const collected = delivered.filter((order) => order.collected);
  const returned = orders.filter((order) => order.status === "devuelto");
  return buildStoreOrderSummary(active, confirmed, delivered, collected, returned);
}
