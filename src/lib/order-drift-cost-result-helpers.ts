import type { OrderStatus } from "@/lib/demo-data";
import type { DriftLine } from "@/lib/order-drift-types";

export const DRIFT_CONFIRMED: OrderStatus[] = ["confirmado", "en_preparacion", "en_transporte", "entregado"];

export type ResultOrder = {
  number: string;
  status: OrderStatus;
  lines: DriftLine[];
};

export function resultEntries(orders: ResultOrder[], sku: string) {
  return orders
    .filter((order) => DRIFT_CONFIRMED.includes(order.status) || order.status === "devuelto")
    .flatMap((order) => order.lines.filter((line) => line.sku === sku).map((line) => ({ number: order.number, line })));
}

export function driftingNumbers(entries: Array<{ number: string; line: DriftLine }>, differs: (line: DriftLine) => boolean) {
  const numbers: string[] = [];
  for (const entry of entries) {
    if (!differs(entry.line) || numbers.includes(entry.number)) continue;
    numbers.push(entry.number);
  }
  return numbers;
}

export function orderPhrase(numbers: string[]) {
  if (numbers.length === 0) return "Estos pedidos";
  if (numbers.length === 1) return numbers[0];
  if (numbers.length === 2) return `${numbers[0]} y ${numbers[1]}`;
  return `${numbers.slice(0, -1).join(", ")} y ${numbers[numbers.length - 1]}`;
}

export function storedAmounts(lines: DriftLine[], pick: (line: DriftLine) => number | undefined, current: number) {
  const values = new Set<number>();
  for (const line of lines) {
    const value = pick(line);
    if (typeof value === "number" && value !== current) values.add(value);
  }
  return [...values];
}
