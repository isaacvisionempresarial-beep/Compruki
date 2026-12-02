import type { OrderStatus } from "@/lib/demo-data";
import { normalizeOrderNumber, normalizePhone } from "@/lib/order-checkout-normalize";
export const PENDING_PHONE_LIMIT = 3;
export function isStoreOrderId(value: string) { return /^ord_(?:[0-9a-f]{8}|[0-9a-f]{32})$/i.test(value.trim()); }
export function nextOrderNumber(numbers: string[]) { let max = 2000; for (const raw of numbers) { const match = /^P-(\d{4,6})$/.exec(normalizeOrderNumber(raw)); const value = match ? Number(match[1]) : 0; if (value > max && value < 1000000) max = value; } return max + 1 > 999999 ? null : `P-${max + 1}`; }
export function pendingPhoneIsFull(orders: Array<{ status: OrderStatus; phone: string; }>, phone: string) { const normalized = normalizePhone(phone); return /^3\d{9}$/.test(normalized) && orders.filter((order) => order.status === "pendiente_confirmacion" && order.phone === normalized).length >= PENDING_PHONE_LIMIT; }
