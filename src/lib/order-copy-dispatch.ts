import type { OrderStatus } from "@/lib/demo-data";
import { dropiHandoffText } from "@/lib/order-copy-handoff";
import type { CopyLine, CopyOrder } from "@/lib/order-copy-types";

export function orderTotal(lines: Array<Pick<CopyLine, "unitPrice" | "quantity">>) {
  return lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
}

const DISPATCH_SHEET: OrderStatus[] = ["confirmado", "en_preparacion", "en_transporte"];

export function dispatchSheetOrders<T extends { status: OrderStatus; number: string }>(orders: T[]) {
  return orders
    .filter((order) => DISPATCH_SHEET.includes(order.status))
    .sort((left, right) => right.number.localeCompare(left.number, "es"));
}

export function dispatchSheetText(orders: Array<CopyOrder & { status: OrderStatus }>) {
  const rows = dispatchSheetOrders(orders);
  if (rows.length === 0) return "";
  return rows.map((order) => dropiHandoffText(order)).join("\n\n---\n\n");
}
