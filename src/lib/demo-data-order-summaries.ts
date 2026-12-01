import type { OrderStatus } from "@/lib/demo-data-constants";
import { estimatedMargin, saleTotal, type DemoOrder } from "@/lib/demo-data-order-model";

export { salesNote } from "@/lib/demo-data-order-summaries-notes";
export { countByStatus, orderWhen } from "@/lib/demo-data-order-summaries-status";

const CONFIRMED: OrderStatus[] = ["confirmado", "en_preparacion", "en_transporte", "entregado"];

const tally = (orders: DemoOrder[]) => ({ count: orders.length, amount: orders.reduce((sum, order) => sum + saleTotal(order), 0) });

export function summarize(orders: DemoOrder[]) {
  const active = orders.filter((order) => order.status !== "cancelado");
  const confirmed = active.filter((order) => CONFIRMED.includes(order.status));
  const delivered = active.filter((order) => order.status === "entregado");
  const collected = delivered.filter((order) => order.collected);

  return {
    registered: tally(active), confirmed: tally(confirmed), delivered: tally(delivered), collected: tally(collected),
    estimatedMargin: confirmed.reduce((sum, order) => sum + estimatedMargin(order), 0), realized: collected.reduce((sum, order) => sum + estimatedMargin(order), 0),
    attention: active.filter((order) => order.attention),
  };
}
