"use client";
import { useState } from "react";
import { loyaltyRedeemQuote, orderCustomerPayable } from "@/lib/loyalty-math";
import type { CheckoutScreenFormProps } from "@/components/store/checkout-screen-form-types";
import { CheckoutScreenHeader } from "@/components/store/checkout-screen-header";
import { CheckoutScreenFormFields } from "@/components/store/checkout-screen-form-fields";

export function CheckoutScreenForm({ checkout, formAction, state, pending, loyalty }: CheckoutScreenFormProps) {
  const [points, setPoints] = useState(0);
  const quote =
    loyalty?.settings
      ? loyaltyRedeemQuote(loyalty.settings, loyalty.balance, checkout.total, points)
      : { error: null, points: 0, discountCop: 0 };
  const payableTotal = orderCustomerPayable(checkout.total, quote.error ? 0 : quote.discountCop);
  return (
    <div className="space-y-6">
      <CheckoutScreenHeader total={payableTotal} />
      <form
        action={formAction}
        className="store-rise grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,26rem)] lg:items-start lg:gap-8"
        style={{ animationDelay: "120ms" }}
      >
        <CheckoutScreenFormFields
          checkout={checkout}
          state={state}
          pending={pending}
          loyalty={loyalty}
          points={points}
          setPoints={setPoints}
          discountCop={quote.error ? 0 : quote.discountCop}
          payableTotal={payableTotal}
        />
      </form>
    </div>
  );
}
