/** Identificadores, teléfono y numeración de pedidos. */
import type { OrderStatus } from "@/lib/demo-data";
import { normalizeOrderNumber, normalizePhone } from "@/lib/order-checkout-normalize";

export const PENDING_PHONE_LIMIT = 3;

/** Acepta IDs cortos legacy (`ord_`+8) y los nuevos (`ord_`+32 hex). */
export function isStoreOrderId(value: string) {
  return /^ord_(?:[0-9a-f]{8}|[0-9a-f]{32})$/i.test(value.trim());
}

/** Siguiente P- libre. Usa el mayor número ya usado, no la cantidad de filas. */
export function nextOrderNumber(numbers: string[]) {
  let max = 2000;
  for (const raw of numbers) {
    const match = /^P-(\d{4,6})$/.exec(normalizeOrderNumber(raw));
    const value = match ? Number(match[1]) : 0;
    if (value > max && value < 1_000_000) max = value;
  }
  return max + 1 > 999_999 ? null : `P-${max + 1}`;
}

export function pendingPhoneIsFull(orders: Array<{ status: OrderStatus; phone: string }>, phone: string) {
  const normalized = normalizePhone(phone);
  if (!/^3\d{9}$/.test(normalized)) return false;
  return orders.filter((order) => order.status === "pendiente_confirmacion" && order.phone === normalized).length >= PENDING_PHONE_LIMIT;
}
