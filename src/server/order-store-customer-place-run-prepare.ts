import type { CheckoutInput, StoreOrder } from "@/lib/store-order";
import { listProducts } from "@/server/catalog-store";
import { allocateOrderId } from "@/server/order-store-io";
import { buildCheckoutLines } from "@/server/order-store-customer-place-lines";
import { buildPlacedStoreOrder } from "@/server/order-store-customer-place-run-build";
import { guardPlaceOrder } from "@/server/order-store-customer-place-run-guard";
export async function prepareCustomerOrder(input: CheckoutInput, orders: StoreOrder[], customer: { userId: string; email: string }) {
  const guarded = await guardPlaceOrder(input, orders); if (guarded.early) return { early: guarded.early };
  const built = buildCheckoutLines(input, await listProducts()); if (built.error) return { early: { error: built.error, order: null } };
  return { early: null, address: guarded.address, order: buildPlacedStoreOrder({ checkout: input, orderId: allocateOrderId(orders.map((item) => item.id)), number: guarded.number, lines: built.lines, customer: { userId: customer.userId, email: customer.email } }) };
}
