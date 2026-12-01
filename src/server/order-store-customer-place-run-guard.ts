import { bogotaNow } from "@/lib/catalog";
import {
  nextOrderNumber,
  pendingCheckoutMatch,
  pendingPhoneIsFull,
  validateCheckout,
  type CheckoutInput,
  type StoreOrder,
} from "@/lib/store-order";
import { CHECKOUT_BURST_ERROR, CHECKOUT_TRY_RULE } from "@/lib/public-limits";
import { clientAddress, takePublicAttempt } from "@/server/public-guard";

export async function guardPlaceOrder(input: CheckoutInput, orders: StoreOrder[]) {
  const existing = orders.find((order) => order.idempotencyKey === input.idempotencyKey);
  if (existing) return { ok: true as const, early: { error: null, order: existing, repeated: false } };

  const address = await clientAddress();
  if (!(await takePublicAttempt("checkout-try", address, CHECKOUT_TRY_RULE))) {
    return { ok: false as const, early: { error: CHECKOUT_BURST_ERROR, order: null } };
  }

  const error = validateCheckout(input);
  if (error) return { ok: false as const, early: { error, order: null } };

  const now = bogotaNow();
  const repeated = orders.find((order) => pendingCheckoutMatch(order, input, now));
  if (repeated) return { ok: true as const, early: { error: null, order: repeated, repeated: true } };
  if (pendingPhoneIsFull(orders, input.phone)) {
    return {
      ok: false as const,
      early: {
        error:
          "Este celular ya tiene 3 pedidos pendientes. No se creó otro. Cuando la tienda confirme uno, se puede dejar uno distinto. El total guardado no cambió. Nadie cobra en la tienda.",
        order: null,
      },
    };
  }
  const number = nextOrderNumber(orders.map((order) => order.number));
  if (!number) {
    return {
      ok: false as const,
      early: { error: "No hay un número libre para el pedido. No se creó. Nadie cobra en la tienda.", order: null },
    };
  }

  return { ok: true as const, address, number, early: null };
}
