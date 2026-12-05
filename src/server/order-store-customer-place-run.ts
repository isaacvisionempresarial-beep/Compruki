import type { CheckoutInput } from "@/lib/store-order";
import { CHECKOUT_BURST_ERROR, CHECKOUT_CREATE_RULE } from "@/lib/public-limits";
import { readOrders, writeOrders } from "@/server/order-store-io";
import { takePublicAttempt } from "@/server/public-guard";
import { scheduleNewOrderPush } from "@/server/order-store-customer-place-notify";
import { prepareCustomerOrder } from "@/server/order-store-customer-place-run-prepare";
import { applySameShipDiscountOnPlace } from "@/server/grouped-purchase-place-order";
import { applyLoyaltyRedeemOnPlace } from "@/server/loyalty-place-order";

export async function placeOrder(input: CheckoutInput, customer?: { userId: string; email: string } | null) {
  if (!customer?.userId) {
    return { error: "Entra con tu cuenta para dejar el pedido. No se creó. Nadie cobra en la tienda.", order: null };
  }
  const orders = await readOrders();
  const prepared = await prepareCustomerOrder(input, orders, customer);
  if (prepared.early) return prepared.early;
  const { order: drafted, address } = prepared;
  if (!(await takePublicAttempt("checkout-create", address, CHECKOUT_CREATE_RULE))) {
    return { error: CHECKOUT_BURST_ERROR, order: null };
  }
  const withShip = await applySameShipDiscountOnPlace(drafted);
  const loyalty = await applyLoyaltyRedeemOnPlace(withShip, input.pointsToRedeem ?? 0);
  if (loyalty.error) return { error: loyalty.error, order: null };
  const order = loyalty.order;
  await writeOrders([order, ...orders]);
  scheduleNewOrderPush(order);
  return { error: null, order, repeated: false };
}
