"use client";

import { useState } from "react";
import { sameShipDiscountCop } from "@/lib/grouped-purchase-math";
import { DEFAULT_GROUPED_PURCHASE_SETTINGS } from "@/lib/grouped-purchase-types";
import { loyaltyRedeemQuote, orderCustomerPayable } from "@/lib/loyalty-math";
import { prepaidDiscountCop } from "@/lib/prepaid-payment-math";
import {
  DEFAULT_PREPAID_PAYMENT_SETTINGS,
  type CheckoutPaymentMethod,
} from "@/lib/prepaid-payment-types";
import type { CheckoutScreenFormProps } from "@/components/store/checkout-screen-form-types";
import { CheckoutScreenHeader } from "@/components/store/checkout-screen-header";
import { CheckoutScreenFormFields } from "@/components/store/checkout-screen-form-fields";

export function CheckoutScreenForm({
  checkout,
  formAction,
  state,
  pending,
  loyalty,
  grouped = DEFAULT_GROUPED_PURCHASE_SETTINGS,
  unitDiscountBySku = {},
  prepaid = DEFAULT_PREPAID_PAYMENT_SETTINGS,
  prepaidUnitDiscountBySku = {},
  initialPaymentMethod = "contra_entrega",
}: CheckoutScreenFormProps) {
  const [points, setPoints] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<CheckoutPaymentMethod>(
    prepaid.enabled ? initialPaymentMethod : "contra_entrega",
  );
  const sameShipDiscount = sameShipDiscountCop(
    checkout.payable.map((row) => ({
      quantity: row.line.quantity,
      product: row.product
        ? {
            sku: row.product.sku,
            dropiShipGroupId: row.product.dropiShipGroupId,
            unitDiscountCop: unitDiscountBySku[row.line.sku] ?? 0,
          }
        : null,
    })),
    grouped,
  );
  const prepaidDiscount =
    paymentMethod === "prepago" && prepaid.enabled
      ? prepaidDiscountCop(
          checkout.payable.map((row) => ({ sku: row.line.sku, quantity: row.line.quantity })),
          prepaidUnitDiscountBySku,
        )
      : 0;
  const baseForLoyalty = Math.max(0, checkout.total - sameShipDiscount - prepaidDiscount);
  const quote =
    loyalty?.settings
      ? loyaltyRedeemQuote(loyalty.settings, loyalty.balance, baseForLoyalty, points)
      : { error: null, points: 0, discountCop: 0 };
  const pointsDiscount = quote.error ? 0 : quote.discountCop;
  const payableTotal = orderCustomerPayable(
    checkout.total,
    pointsDiscount,
    sameShipDiscount,
    prepaidDiscount,
  );
  return (
    <div className="space-y-6">
      <CheckoutScreenHeader total={payableTotal} paymentMethod={paymentMethod} />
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
          discountCop={pointsDiscount}
          sameShipDiscount={sameShipDiscount}
          prepaidDiscount={prepaidDiscount}
          payableTotal={payableTotal}
          loyaltyOrderTotal={baseForLoyalty}
          prepaid={prepaid}
          paymentMethod={paymentMethod}
          setPaymentMethod={setPaymentMethod}
        />
      </form>
    </div>
  );
}
