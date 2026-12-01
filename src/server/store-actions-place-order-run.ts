import type { assertCustomerSession } from "@/server/customer-auth";
import { saveCustomerCart } from "@/server/customer-cart";
import { placeOrder } from "@/server/order-store";
import { parsePlaceOrderLines } from "@/server/store-actions-place-order-parse";
import { placeOrderCheckoutInput } from "@/server/store-actions-place-order-input";

type CustomerSession = NonNullable<Awaited<ReturnType<typeof assertCustomerSession>>>;

export async function runPlaceOrder(formData: FormData, session: CustomerSession) {
  const parsed = parsePlaceOrderLines(formData);
  if ("error" in parsed) return { error: parsed.error as string | null, order: null, repeated: false };
  const result = await placeOrder(placeOrderCheckoutInput(formData, parsed.lines), { userId: session.user.id, email: session.profile.email || session.user.email || "" });
  if (!result.error && result.order) await saveCustomerCart(session.user.id, []);
  return result;
}
