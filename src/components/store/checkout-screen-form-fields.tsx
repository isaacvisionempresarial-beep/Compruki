"use client";

import type { PlaceOrderState } from "@/server/store-actions";
import { CheckoutPaymentSection } from "@/components/store/checkout-payment-section";
import { CheckoutSummarySection } from "@/components/store/checkout-summary-section";
import { CheckoutScreenFormHidden } from "@/components/store/checkout-screen-form-hidden";
import { CheckoutScreenFormDelivery } from "@/components/store/checkout-screen-form-delivery";
import type { useCheckoutScreen } from "@/components/store/use-checkout-screen";

type Checkout = ReturnType<typeof useCheckoutScreen>;

export function CheckoutScreenFormFields({
  checkout,
  state,
  pending,
}: {
  checkout: Checkout;
  state: PlaceOrderState;
  pending: boolean;
}) {
  return (
    <>
      <CheckoutScreenFormHidden checkout={checkout} />
      <div className="space-y-3 lg:order-2">
        <CheckoutSummarySection payable={checkout.payable} total={checkout.total} />
      </div>
      <div className="space-y-3 lg:order-1">
        <CheckoutScreenFormDelivery checkout={checkout} />
        <CheckoutPaymentSection
          accepted={checkout.accepted}
          setAccepted={checkout.setAccepted}
          state={state}
          handoff={checkout.handoff}
          total={checkout.total}
          pending={pending}
          canConfirm={checkout.canConfirm}
        />
      </div>
    </>
  );
}
