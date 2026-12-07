"use client";

import { useActionState } from "react";
import type { PublicProduct } from "@/server/catalog-store";
import type { GroupedPurchaseSettings } from "@/lib/grouped-purchase-types";
import { DEFAULT_GROUPED_PURCHASE_SETTINGS } from "@/lib/grouped-purchase-types";
import type { LoyaltySettings } from "@/lib/loyalty-types";
import type { CheckoutPaymentMethod, PrepaidPaymentSettings } from "@/lib/prepaid-payment-types";
import { DEFAULT_PREPAID_PAYMENT_SETTINGS } from "@/lib/prepaid-payment-types";
import { type PlaceOrderState } from "@/server/store-actions";
import { placeOrderAction } from "@/server/store-actions-place-order";
import { CheckoutScreenForm } from "@/components/store/checkout-screen-form";
import { CheckoutBlockedState, CheckoutLoadingState } from "@/components/store/checkout-screen-states";
import { useCheckoutScreen } from "@/components/store/use-checkout-screen";

const initialState: PlaceOrderState = { error: null };

export function CheckoutScreen({
  products,
  defaults,
  loyalty,
  grouped = DEFAULT_GROUPED_PURCHASE_SETTINGS,
  unitDiscountBySku = {},
  prepaid = DEFAULT_PREPAID_PAYMENT_SETTINGS,
  prepaidUnitDiscountBySku = {},
  initialPaymentMethod = "contra_entrega",
}: {
  products: PublicProduct[];
  defaults?: { customerName?: string; phone?: string };
  loyalty?: { settings: LoyaltySettings; balance: number } | null;
  grouped?: GroupedPurchaseSettings;
  unitDiscountBySku?: Record<string, number>;
  prepaid?: PrepaidPaymentSettings;
  prepaidUnitDiscountBySku?: Record<string, number>;
  initialPaymentMethod?: CheckoutPaymentMethod;
}) {
  const [state, formAction, pending] = useActionState(placeOrderAction, initialState);
  const checkout = useCheckoutScreen(products, defaults);
  if (!checkout.cart.ready) return <CheckoutLoadingState />;
  return checkout.blocked || checkout.payload.length === 0 ? (
    <CheckoutBlockedState />
  ) : (
    <CheckoutScreenForm
      checkout={checkout}
      formAction={formAction}
      state={state}
      pending={pending}
      loyalty={loyalty ?? null}
      grouped={grouped}
      unitDiscountBySku={unitDiscountBySku}
      prepaid={prepaid}
      prepaidUnitDiscountBySku={prepaidUnitDiscountBySku}
      initialPaymentMethod={initialPaymentMethod}
    />
  );
}
