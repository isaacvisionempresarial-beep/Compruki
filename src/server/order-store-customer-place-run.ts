import type { CheckoutInput } from "@/lib/store-order";
import { CHECKOUT_BURST_ERROR, CHECKOUT_CREATE_RULE } from "@/lib/public-limits";
import { listProducts } from "@/server/catalog-store";
import { allocateOrderId, readOrders, writeOrders } from "@/server/order-store-io";
import { takePublicAttempt } from "@/server/public-guard";
import { buildCheckoutLines } from "@/server/order-store-customer-place-lines";
import { buildPlacedStoreOrder } from "@/server/order-store-customer-place-run-build";
import { scheduleNewOrderPush } from "@/server/order-store-customer-place-notify";
import { guardPlaceOrder } from "@/server/order-store-customer-place-run-guard";

export async function placeOrder(input: CheckoutInput, customer?: { userId: string; email: string } | null) {
  if (!customer?.userId) return { error: "Entra con tu cuenta para dejar el pedido. No se creó. Nadie cobra en la tienda.", order: null };

  const orders = await readOrders();
  const guarded = await guardPlaceOrder(input, orders);
  if (guarded.early) return guarded.early;

  const built = buildCheckoutLines(input, await listProducts());
  if (built.error) return { error: built.error, order: null };

  const orderId = allocateOrderId(orders.map((item) => item.id));
  const { userId, email } = customer;
  const order = buildPlacedStoreOrder({ checkout: input, orderId, number: guarded.number, lines: built.lines, customer: { userId, email } });

  if (!(await takePublicAttempt("checkout-create", guarded.address, CHECKOUT_CREATE_RULE))) return { error: CHECKOUT_BURST_ERROR, order: null };

  await writeOrders([order, ...orders]);
  scheduleNewOrderPush(order);

  return { error: null, order, repeated: false };
}
