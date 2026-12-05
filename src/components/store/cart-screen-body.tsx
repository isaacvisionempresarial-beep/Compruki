"use client";
import { CartHeroSection } from "@/components/store/cart-hero-section";
import { CartScreenGrid } from "@/components/store/cart-screen-grid";
import type { cartScreenDerived } from "@/components/store/cart-screen-derived";
import type { LoyaltySettings } from "@/lib/loyalty-types";

export function CartScreenBody({
  derived,
  buyerName,
  loyalty,
}: {
  derived: ReturnType<typeof cartScreenDerived>;
  buyerName: string | null;
  loyalty?: { balance: number; settings: LoyaltySettings } | null;
}) {
  return (
    <div>
      <CartHeroSection buyerName={buyerName} loyalty={loyalty} />
      <div className="store-rise mt-5" style={{ animationDelay: "110ms" }}>
        <CartScreenGrid {...derived} buyerName={buyerName} />
      </div>
    </div>
  );
}
