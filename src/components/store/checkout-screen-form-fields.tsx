"use client";

import type { PlaceOrderState } from "@/server/store-actions";
import { CheckoutLoyaltyRedeem } from "@/components/store/checkout-loyalty-redeem";
import { CheckoutSummarySection } from "@/components/store/checkout-summary-section";
import { CheckoutScreenFormHidden } from "@/components/store/checkout-screen-form-hidden";
import { CheckoutScreenFormMain } from "@/components/store/checkout-screen-form-main";
import type { CheckoutLoyaltyProps } from "@/components/store/checkout-screen-form-types";
import type { useCheckoutScreen } from "@/components/store/use-checkout-screen";
import type { CheckoutPaymentMethod } from "@/lib/prepaid-payment-types";
import type { PrepaidPaymentSettings } from "@/lib/prepaid-payment-types";
import { DEFAULT_PREPAID_PAYMENT_SETTINGS } from "@/lib/prepaid-payment-types";

export function CheckoutScreenFormFields({
  checkout,
  state,
  pending,
  loyalty,
  points,
  setPoints,
  discountCop,
  sameShipDiscount = 0,
  prepaidDiscount = 0,
  payableTotal,
  loyaltyOrderTotal,
  prepaid = DEFAULT_PREPAID_PAYMENT_SETTINGS,
  paymentMethod,
  setPaymentMethod,
}: {
  checkout: ReturnType<typeof useCheckoutScreen>;
  state: PlaceOrderState;
  pending: boolean;
  loyalty?: CheckoutLoyaltyProps;
  points: number;
  setPoints: (value: number) => void;
  discountCop: number;
  sameShipDiscount?: number;
  prepaidDiscount?: number;
  payableTotal: number;
  loyaltyOrderTotal: number;
  prepaid?: PrepaidPaymentSettings;
  paymentMethod: CheckoutPaymentMethod;
  setPaymentMethod: (value: CheckoutPaymentMethod) => void;
}) {
  return (
    <>
      <CheckoutScreenFormHidden checkout={checkout} />
      <div className="space-y-4 lg:sticky lg:top-28 lg:order-2">
        <CheckoutSummarySection
          payable={checkout.payable}
          total={payableTotal}
          merchandiseTotal={checkout.total}
          discountCop={discountCop}
          sameShipDiscount={sameShipDiscount}
          prepaidDiscount={prepaidDiscount}
          paymentMethod={paymentMethod}
        />
      </div>
      <div className="space-y-6 lg:order-1">
        <CheckoutScreenFormMain
          checkout={checkout}
          state={state}
          pending={pending}
          total={payableTotal}
          prepaid={prepaid}
          paymentMethod={paymentMethod}
          setPaymentMethod={setPaymentMethod}
        />
        {loyalty ? (
          <CheckoutLoyaltyRedeem
            settings={loyalty.settings}
            balance={loyalty.balance}
            orderTotal={loyaltyOrderTotal}
            points={points}
            setPoints={setPoints}
          />
        ) : null}
      </div>
    </>
  );
}
