"use client";
import type { CheckoutScreenFormProps } from "@/components/store/checkout-screen-form-types";
import { CheckoutScreenHeader } from "@/components/store/checkout-screen-header";
import { CheckoutScreenFormFields } from "@/components/store/checkout-screen-form-fields";
export function CheckoutScreenForm({ checkout, formAction, state, pending }: CheckoutScreenFormProps) {
  return (
    <div className="space-y-3">
      <CheckoutScreenHeader total={checkout.total} />
      <form action={formAction} className="store-rise grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,22rem)]" style={{ animationDelay: "120ms" }}>
        <CheckoutScreenFormFields checkout={checkout} state={state} pending={pending} />
      </form>
    </div>
  );
}
