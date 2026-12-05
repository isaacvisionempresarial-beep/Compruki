"use client";
import type { PlaceOrderState } from "@/server/store-actions";
import { CheckoutPaymentSection } from "@/components/store/checkout-payment-section";
import { CheckoutScreenFormDelivery } from "@/components/store/checkout-screen-form-delivery";
import type { useCheckoutScreen } from "@/components/store/use-checkout-screen";

export function CheckoutScreenFormMain({
  checkout,
  state,
  pending,
  total,
}: {
  checkout: ReturnType<typeof useCheckoutScreen>;
  state: PlaceOrderState;
  pending: boolean;
  total: number;
}) {
  return (
    <>
      <CheckoutScreenFormDelivery checkout={checkout} />
      <CheckoutPaymentSection
        accepted={checkout.accepted}
        setAccepted={checkout.setAccepted}
        state={state}
        handoff={checkout.handoff}
        total={total}
        pending={pending}
        canConfirm={checkout.canConfirm}
      />
    </>
  );
}
