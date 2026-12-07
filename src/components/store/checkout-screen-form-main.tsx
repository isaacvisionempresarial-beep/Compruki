"use client";

import type { PlaceOrderState } from "@/server/store-actions";
import { CheckoutPaymentSection } from "@/components/store/checkout-payment-section";
import { CheckoutScreenFormDelivery } from "@/components/store/checkout-screen-form-delivery";
import type { useCheckoutScreen } from "@/components/store/use-checkout-screen";
import type { CheckoutPaymentMethod } from "@/lib/prepaid-payment-types";
import type { PrepaidPaymentSettings } from "@/lib/prepaid-payment-types";
import { DEFAULT_PREPAID_PAYMENT_SETTINGS } from "@/lib/prepaid-payment-types";

export function CheckoutScreenFormMain({
  checkout,
  state,
  pending,
  total,
  prepaid = DEFAULT_PREPAID_PAYMENT_SETTINGS,
  paymentMethod,
  setPaymentMethod,
}: {
  checkout: ReturnType<typeof useCheckoutScreen>;
  state: PlaceOrderState;
  pending: boolean;
  total: number;
  prepaid?: PrepaidPaymentSettings;
  paymentMethod: CheckoutPaymentMethod;
  setPaymentMethod: (value: CheckoutPaymentMethod) => void;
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
        canConfirm={checkout.canConfirm && paymentMethod === "contra_entrega"}
        prepaid={prepaid}
        paymentMethod={paymentMethod}
        setPaymentMethod={setPaymentMethod}
      />
    </>
  );
}
