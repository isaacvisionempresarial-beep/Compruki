import { CheckoutScreenHeaderCopy } from "@/components/store/checkout-screen-header-copy";
import type { CheckoutPaymentMethod } from "@/lib/prepaid-payment-types";

export function CheckoutScreenHeader({
  total,
  paymentMethod = "contra_entrega",
}: {
  total: number;
  paymentMethod?: CheckoutPaymentMethod;
}) {
  return (
    <section className="store-rise" style={{ animationDelay: "40ms" }}>
      <CheckoutScreenHeaderCopy total={total} paymentMethod={paymentMethod} />
    </section>
  );
}
