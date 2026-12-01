import type { OrderStatus } from "@/lib/demo-data";
import type { DriftLine } from "@/lib/order-drift-types";

export { storedAmounts } from "@/lib/order-drift-cost-result-amounts";
export { orderPhrase } from "@/lib/order-drift-cost-result-phrase";

export const DRIFT_CONFIRMED: OrderStatus[] = ["confirmado", "en_preparacion", "en_transporte", "entregado"];

export type ResultOrder = { number: string; status: OrderStatus; lines: DriftLine[] };

export function resultEntries(orders: ResultOrder[], sku: string) {
  return orders
    .filter((order) => DRIFT_CONFIRMED.includes(order.status) || order.status === "devuelto")
    .flatMap((order) => order.lines.filter((line) => line.sku === sku).map((line) => ({ number: order.number, line })));
}

export function driftingNumbers(entries: Array<{ number: string; line: DriftLine }>, differs: (line: DriftLine) => boolean) {
  const numbers: string[] = [];
  for (const entry of entries) if (differs(entry.line) && !numbers.includes(entry.number)) numbers.push(entry.number);
  return numbers;
}
