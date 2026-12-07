"use client";
import { CartScreenGridItems } from "@/components/store/cart-screen-grid-items";
import { CartSummarySection } from "@/components/store/cart-summary-section";
import type { cartScreenDerived } from "@/components/store/cart-screen-derived";
import type { PrepaidPaymentSettings } from "@/lib/prepaid-payment-types";
import { DEFAULT_PREPAID_PAYMENT_SETTINGS } from "@/lib/prepaid-payment-types";

type Props = ReturnType<typeof cartScreenDerived> & {
  buyerName: string | null;
  prepaid?: PrepaidPaymentSettings;
  prepaidDiscount?: number;
};

export function CartScreenGrid({
  rows,
  payable,
  total,
  canContinue,
  blockedHint,
  shipmentCount,
  sameShipDiscount,
  buyerName,
  prepaid = DEFAULT_PREPAID_PAYMENT_SETTINGS,
  prepaidDiscount = 0,
}: Props) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,24rem)] lg:items-start lg:gap-8">
      <CartScreenGridItems rows={rows} />
      <CartSummarySection
        rowCount={rows.length}
        payableCount={payable.length}
        total={total}
        canContinue={canContinue}
        blockedHint={blockedHint}
        buyerName={buyerName}
        shipmentCount={shipmentCount}
        sameShipDiscount={sameShipDiscount}
        prepaid={prepaid}
        prepaidDiscount={prepaidDiscount}
      />
    </div>
  );
}
