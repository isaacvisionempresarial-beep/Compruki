/** Detección de checkout repetido en ventana corta. */
import type { CheckoutInput } from "@/lib/order-checkout-types";
import { lineKey, samePlace } from "@/lib/order-checkout-match-keys";
import { normalizePhone } from "@/lib/order-checkout-normalize";
import type { PendingCheckoutOrder } from "@/lib/order-checkout-match-types";

const REPEAT_WINDOW_MS = 30 * 60 * 1000;

/** Mismo celular, dirección y productos, todavía pendiente y dejado en la última media hora. */
export function pendingCheckoutMatch(order: PendingCheckoutOrder, input: CheckoutInput, nowIso: string) {
  if (order.status !== "pendiente_confirmacion" || order.phone !== normalizePhone(input.phone)) return false;
  if (samePlace(order.city) !== samePlace(input.city) || samePlace(order.department ?? "") !== samePlace(input.department)) return false;
  if (samePlace(order.address) !== samePlace(input.address) || lineKey(order.lines) !== lineKey(input.lines)) return false;
  const age = Date.parse(nowIso) - Date.parse(order.createdAt);
  return Number.isFinite(age) && age >= 0 && age <= REPEAT_WINDOW_MS;
}
