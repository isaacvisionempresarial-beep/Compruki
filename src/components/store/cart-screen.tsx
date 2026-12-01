"use client";

import type { PublicProduct } from "@/server/catalog-store";
import { useCart } from "@/components/store/cart-state";
import { CartHeroSection } from "@/components/store/cart-hero-section";
import { CartScreenGrid } from "@/components/store/cart-screen-grid";
import { CartLayoutHeaders } from "@/components/store/cart-summary-section";
import { CartLoadingState } from "@/components/store/cart-screen-states";
import { cartScreenDerived } from "@/components/store/cart-screen-derived";

export function CartScreen({ products, buyerName = null }: { products: PublicProduct[]; buyerName?: string | null }) {
  const cart = useCart();
  const derived = cartScreenDerived(products, cart.lines);
  if (!cart.ready) return <CartLoadingState />;
  return (
    <div>
      <CartHeroSection buyerName={buyerName} />
      <div className="store-rise mt-4" style={{ animationDelay: "110ms" }}>
        <CartLayoutHeaders />
        <CartScreenGrid {...derived} buyerName={buyerName} />
      </div>
    </div>
  );
}
