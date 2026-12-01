/** Validación de checkout y datos de entrega. */
import type { CheckoutInput } from "@/lib/order-checkout-types";
import { checkoutHeadError } from "@/lib/order-checkout-validate-head";
import { checkoutTailError } from "@/lib/order-checkout-validate-lines";

export { validateDocument, validateDepartment } from "@/lib/order-checkout-validate-fields";
export { validateDelivery } from "@/lib/order-checkout-validate-delivery";

export function validateCheckout(input: CheckoutInput) {
  return checkoutHeadError(input) ?? checkoutTailError(input);
}
