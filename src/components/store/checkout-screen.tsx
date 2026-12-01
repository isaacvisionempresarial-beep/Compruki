"use client";

import { useActionState } from "react";
import type { PublicProduct } from "@/server/catalog-store";
import { placeOrderAction, type PlaceOrderState } from "@/server/store-actions";
import { CheckoutScreenForm } from "@/components/store/checkout-screen-form";
import { CheckoutBlockedState, CheckoutLoadingState } from "@/components/store/checkout-screen-states";
import { useCheckoutScreen } from "@/components/store/use-checkout-screen";

const initialState: PlaceOrderState = { error: null };

export function CheckoutScreen({
  products,
  defaults,
}: {
  products: PublicProduct[];
  defaults?: { customerName?: string; phone?: string };
}) {
  const [state, formAction, pending] = useActionState(placeOrderAction, initialState);
  const checkout = useCheckoutScreen(products, defaults);

  if (!checkout.cart.ready) {
    return <CheckoutLoadingState />;
  }

  if (checkout.blocked || checkout.payload.length === 0) {
    return <CheckoutBlockedState />;
  }

  return (
    <CheckoutScreenForm
      checkout={checkout}
      formAction={formAction}
      state={state}
      pending={pending}
    />
  );
}
