import { formatDay } from "@/lib/format";
import { STATUS_LABEL, STATUS_SEQUENCE, type OrderStatus } from "@/lib/demo-data-constants";
import {
  estimatedMargin,
  saleTotal,
  type DemoOrder,
} from "@/lib/demo-data-order-model";
import { relativeDay } from "@/lib/demo-data-order-period";

export { salesNote } from "@/lib/demo-data-order-summaries-notes";

const CONFIRMED: OrderStatus[] = ["confirmado", "en_preparacion", "en_transporte", "entregado"];

function sumSales(orders: DemoOrder[]) {
  return orders.reduce((sum, order) => sum + saleTotal(order), 0);
}

export function summarize(orders: DemoOrder[]) {
  const active = orders.filter((order) => order.status !== "cancelado");
  const confirmed = active.filter((order) => CONFIRMED.includes(order.status));
  const delivered = active.filter((order) => order.status === "entregado");
  const collected = delivered.filter((order) => order.collected);

  return {
    registered: { count: active.length, amount: sumSales(active) },
    confirmed: { count: confirmed.length, amount: sumSales(confirmed) },
    delivered: { count: delivered.length, amount: sumSales(delivered) },
    collected: { count: collected.length, amount: sumSales(collected) },
    estimatedMargin: confirmed.reduce((sum, order) => sum + estimatedMargin(order), 0),
    realized: collected.reduce((sum, order) => sum + estimatedMargin(order), 0),
    attention: active.filter((order) => order.attention),
  };
}

export function countByStatus(orders: DemoOrder[]) {
  return STATUS_SEQUENCE.map((status) => ({
    status,
    label: STATUS_LABEL[status],
    count: orders.filter((order) => order.status === status).length,
  }));
}

export function orderWhen(order: DemoOrder) {
  return `${relativeDay(order.placedAt)} · ${formatDay(order.placedAt)}`;
}
