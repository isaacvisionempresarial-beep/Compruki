"use client";
import type { PublicProduct } from "@/server/catalog-store"; import { useCart } from "@/components/store/cart-state";
import { CartScreenBody } from "@/components/store/cart-screen-body";
import { CartLoadingState } from "@/components/store/cart-screen-states";
import { cartScreenDerived } from "@/components/store/cart-screen-derived";
export function CartScreen({ products, buyerName = null }: { products: PublicProduct[]; buyerName?: string | null }) {
  const cart = useCart(), derived = cartScreenDerived(products, cart.lines);
  if (!cart.ready) return <CartLoadingState />;
  return <CartScreenBody derived={derived} buyerName={buyerName} />; }
