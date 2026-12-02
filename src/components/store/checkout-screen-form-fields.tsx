"use client";
import type { PlaceOrderState } from "@/server/store-actions";
import { CheckoutSummarySection } from "@/components/store/checkout-summary-section";
import { CheckoutScreenFormHidden } from "@/components/store/checkout-screen-form-hidden";
import { CheckoutScreenFormMain } from "@/components/store/checkout-screen-form-main";
import type { useCheckoutScreen } from "@/components/store/use-checkout-screen";
export function CheckoutScreenFormFields({ checkout, state, pending }: { checkout: ReturnType<typeof useCheckoutScreen>; state: PlaceOrderState; pending: boolean }) {
  return <>
    <CheckoutScreenFormHidden checkout={checkout} />
    <div className="space-y-3 lg:order-2"><CheckoutSummarySection payable={checkout.payable} total={checkout.total} /></div>
    <CheckoutScreenFormMain checkout={checkout} state={state} pending={pending} />
  </>;
}
