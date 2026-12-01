/** Detección de checkout repetido en ventana corta. */
import type { OrderStatus } from "@/lib/demo-data";
import type { CheckoutInput } from "@/lib/order-checkout-types";
import { normalizePhone } from "@/lib/order-checkout-normalize";

const REPEAT_WINDOW_MS = 30 * 60 * 1000;

function samePlace(value: string) {
  return value.trim().replace(/\s+/g, " ").toLocaleLowerCase("es");
}

function lineKey(lines: Array<{ sku: string; quantity: number; variant?: string }>) {
  return lines
    .map((line) => `${line.sku.trim().toUpperCase()}|${(line.variant ?? "").trim().toLocaleLowerCase("es")}|${line.quantity}`)
    .sort()
    .join(";");
}

/** Mismo celular, dirección y productos, todavía pendiente y dejado en la última media hora. */
export function pendingCheckoutMatch(
  order: {
    status: OrderStatus;
    phone: string;
    city: string;
    address: string;
    department?: string;
    lines: Array<{ sku: string; quantity: number; variant?: string }>;
    createdAt: string;
  },
  input: CheckoutInput,
  nowIso: string,
) {
  if (order.status !== "pendiente_confirmacion") return false;
  if (order.phone !== normalizePhone(input.phone)) return false;
  if (samePlace(order.city) !== samePlace(input.city)) return false;
  if (samePlace(order.department ?? "") !== samePlace(input.department)) return false;
  if (samePlace(order.address) !== samePlace(input.address)) return false;
  const incoming = lineKey(input.lines.map((line) => ({ sku: line.sku, quantity: line.quantity, variant: line.variant })));
  if (lineKey(order.lines) !== incoming) return false;
  const age = Date.parse(nowIso) - Date.parse(order.createdAt);
  return Number.isFinite(age) && age >= 0 && age <= REPEAT_WINDOW_MS;
}