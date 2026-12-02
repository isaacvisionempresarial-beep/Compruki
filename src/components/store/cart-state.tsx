"use client";
import type { ReactNode } from "react";
import { CartContext } from "@/components/store/cart-state-context";
import { useCartState } from "@/components/store/use-cart-state";
export { useCart } from "@/components/store/cart-state-context";
export type { CartLine } from "@/components/store/cart-state-storage";
export function CartProvider({ children }: { children: ReactNode }) {
  return <CartContext.Provider value={useCartState()}>{children}</CartContext.Provider>;
}
