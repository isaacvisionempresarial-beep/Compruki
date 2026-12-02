"use client";
import { CartHeroSection } from "@/components/store/cart-hero-section";
import { CartScreenGrid } from "@/components/store/cart-screen-grid";
import { CartLayoutHeaders } from "@/components/store/cart-summary-section";
import type { cartScreenDerived } from "@/components/store/cart-screen-derived";
export function CartScreenBody({ derived, buyerName }: { derived: ReturnType<typeof cartScreenDerived>; buyerName: string | null }) {
  return (
    <div><CartHeroSection buyerName={buyerName} />
      <div className="store-rise mt-4" style={{ animationDelay: "110ms" }}>
        <CartLayoutHeaders /><CartScreenGrid {...derived} buyerName={buyerName} />
      </div>
    </div>
  );
}
