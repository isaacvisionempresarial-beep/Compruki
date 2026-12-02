import type { CheckoutInput, StoreOrder } from "@/lib/store-order";
import { CHECKOUT_BURST_ERROR, CHECKOUT_TRY_RULE } from "@/lib/public-limits";
import { clientAddress, takePublicAttempt } from "@/server/public-guard";
import { placeOrderChecks } from "@/server/order-store-customer-place-run-checks";

export async function guardPlaceOrder(input: CheckoutInput, orders: StoreOrder[]) {
  const existing = orders.find((order) => order.idempotencyKey === input.idempotencyKey);
  if (existing) return { ok: true as const, early: { error: null, order: existing, repeated: false } };
  const address = await clientAddress();
  if (!(await takePublicAttempt("checkout-try", address, CHECKOUT_TRY_RULE))) return { ok: false as const, early: { error: CHECKOUT_BURST_ERROR, order: null } };
  return placeOrderChecks(input, orders, address);
}
