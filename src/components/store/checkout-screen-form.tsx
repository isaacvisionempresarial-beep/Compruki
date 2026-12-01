"use client";

import type { PlaceOrderState } from "@/server/store-actions";
import { CheckoutScreenHeader } from "@/components/store/checkout-screen-header";
import { CheckoutScreenFormFields } from "@/components/store/checkout-screen-form-fields";
import type { useCheckoutScreen } from "@/components/store/use-checkout-screen";

type Checkout = ReturnType<typeof useCheckoutScreen>;
type Props = { checkout: Checkout; formAction: (payload: FormData) => void; state: PlaceOrderState; pending: boolean };

export function CheckoutScreenForm({ checkout, formAction, state, pending }: Props) {
  return (
    <div className="space-y-3">
      <CheckoutScreenHeader total={checkout.total} />

      <form
        action={formAction}
        className="store-rise grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,22rem)]"
        style={{ animationDelay: "120ms" }}
      >
        <CheckoutScreenFormFields checkout={checkout} state={state} pending={pending} />
      </form>
    </div>
  );
}
