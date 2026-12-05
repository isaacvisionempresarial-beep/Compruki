"use client";
import type { PublicProduct } from "@/server/catalog-store";
import type { LoyaltySettings } from "@/lib/loyalty-types";
import { useCart } from "@/components/store/cart-state";
import { CartScreenBody } from "@/components/store/cart-screen-body";
import { CartLoadingState } from "@/components/store/cart-screen-states";
import { cartScreenDerived } from "@/components/store/cart-screen-derived";

export function CartScreen({
  products,
  buyerName = null,
  loyalty = null,
}: {
  products: PublicProduct[];
  buyerName?: string | null;
  loyalty?: { balance: number; settings: LoyaltySettings } | null;
}) {
  const cart = useCart();
  const derived = cartScreenDerived(products, cart.lines);
  if (!cart.ready) return <CartLoadingState />;
  return <CartScreenBody derived={derived} buyerName={buyerName} loyalty={loyalty} />;
}
