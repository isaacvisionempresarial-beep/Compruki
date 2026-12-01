"use client";
import { createContext, useContext } from "react";
import type { CartApi } from "@/components/store/cart-state-api";
export const CartContext = createContext<CartApi | null>(null);
export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("El carrito solo está disponible dentro de la tienda.");
  return cart;
}
