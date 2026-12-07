"use client";
import { CartHeroSection } from "@/components/store/cart-hero-section";
import { CartScreenGrid } from "@/components/store/cart-screen-grid";
import type { cartScreenDerived } from "@/components/store/cart-screen-derived";
import type { LoyaltySettings } from "@/lib/loyalty-types";
import type { PrepaidPaymentSettings } from "@/lib/prepaid-payment-types";
import { DEFAULT_PREPAID_PAYMENT_SETTINGS } from "@/lib/prepaid-payment-types";

export function CartScreenBody({
  derived,
  buyerName,
  loyalty,
  prepaid = DEFAULT_PREPAID_PAYMENT_SETTINGS,
  prepaidDiscount = 0,
}: {
  derived: ReturnType<typeof cartScreenDerived>;
  buyerName: string | null;
  loyalty?: { balance: number; settings: LoyaltySettings } | null;
  prepaid?: PrepaidPaymentSettings;
  prepaidDiscount?: number;
}) {
  return (
    <div>
      <CartHeroSection buyerName={buyerName} loyalty={loyalty} />
      <div className="store-rise mt-5" style={{ animationDelay: "110ms" }}>
        <CartScreenGrid
          {...derived}
          buyerName={buyerName}
          prepaid={prepaid}
          prepaidDiscount={prepaidDiscount}
        />
      </div>
    </div>
  );
}
