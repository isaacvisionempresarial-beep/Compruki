"use client";

import type { useCheckoutScreen } from "@/components/store/use-checkout-screen";

type Checkout = ReturnType<typeof useCheckoutScreen>;

export function CheckoutScreenFormHidden({ checkout }: { checkout: Checkout }) {
  return (
    <>
      <input type="hidden" name="idempotencyKey" value={checkout.idempotencyKey} />
      <input type="hidden" name="lines" value={JSON.stringify(checkout.payload)} />
      <input
        type="hidden"
        name="campaignSkus"
        value={JSON.stringify(
          checkout.payload.filter((line) => checkout.campaignSkus.includes(line.sku)).map((line) => line.sku),
        )}
      />
    </>
  );
}
