"use client";

import { useState } from "react";
import { CartSummarySectionBody } from "@/components/store/cart-summary-section-body";
import { CartSummarySectionHeader } from "@/components/store/cart-summary-section-header";
import type { CheckoutPaymentMethod } from "@/lib/prepaid-payment-types";
import type { PrepaidPaymentSettings } from "@/lib/prepaid-payment-types";
import { DEFAULT_PREPAID_PAYMENT_SETTINGS } from "@/lib/prepaid-payment-types";

export function CartSummarySection({
  rowCount,
  payableCount,
  total,
  canContinue,
  blockedHint,
  buyerName,
  shipmentCount = 1,
  sameShipDiscount = 0,
  prepaid = DEFAULT_PREPAID_PAYMENT_SETTINGS,
  prepaidDiscount = 0,
}: {
  rowCount: number;
  payableCount: number;
  total: number;
  canContinue: boolean;
  blockedHint: string;
  buyerName?: string | null;
  shipmentCount?: number;
  sameShipDiscount?: number;
  prepaid?: PrepaidPaymentSettings;
  prepaidDiscount?: number;
}) {
  const [paymentMethod, setPaymentMethod] = useState<CheckoutPaymentMethod>("contra_entrega");
  return (
    <aside
      className="overflow-hidden rounded-[24px] border border-line bg-card lg:sticky lg:top-28"
      aria-label="Resumen de lo que llevas"
    >
      <CartSummarySectionHeader
        rowCount={rowCount}
        payableCount={payableCount}
        total={total}
        shipmentCount={shipmentCount}
        sameShipDiscount={sameShipDiscount}
        prepaidDiscount={prepaidDiscount}
        paymentMethod={paymentMethod}
      />
      <CartSummarySectionBody
        rowCount={rowCount}
        canContinue={canContinue}
        blockedHint={blockedHint}
        buyerName={buyerName}
        prepaid={prepaid}
        paymentMethod={paymentMethod}
        setPaymentMethod={setPaymentMethod}
        prepaidDiscount={prepaidDiscount}
      />
    </aside>
  );
}
