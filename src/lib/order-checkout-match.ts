/** Detección de checkout repetido en ventana corta. */
import type { OrderStatus } from "@/lib/demo-data";
import type { CheckoutInput } from "@/lib/order-checkout-types";
import { lineKey, samePlace } from "@/lib/order-checkout-match-keys";
import { normalizePhone } from "@/lib/order-checkout-normalize";

const REPEAT_WINDOW_MS = 30 * 60 * 1000;

/** Mismo celular, dirección y productos, todavía pendiente y dejado en la última media hora. */
export function pendingCheckoutMatch(
  order: {
    status: OrderStatus; phone: string; city: string; address: string; department?: string;
    lines: Array<{ sku: string; quantity: number; variant?: string }>; createdAt: string;
  },
  input: CheckoutInput, nowIso: string,
) {
  if (order.status !== "pendiente_confirmacion") return false;
  if (order.phone !== normalizePhone(input.phone)) return false;
  if (samePlace(order.city) !== samePlace(input.city)) return false;
  if (samePlace(order.department ?? "") !== samePlace(input.department)) return false;
  if (samePlace(order.address) !== samePlace(input.address)) return false;
  if (lineKey(order.lines) !== lineKey(input.lines)) return false;
  const age = Date.parse(nowIso) - Date.parse(order.createdAt);
  return Number.isFinite(age) && age >= 0 && age <= REPEAT_WINDOW_MS;
}
