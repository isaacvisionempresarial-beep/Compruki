"use client";

import { createContext, useContext, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { readStoredLines, type CartLine } from "@/components/store/cart-state-storage";
import { useCartMutations } from "@/components/store/cart-state-mutations";
import { useCartAccountSync } from "@/components/store/cart-state-sync";
import type { CartApi } from "@/components/store/cart-state-api";

export type { CartLine } from "@/components/store/cart-state-storage";

const CartContext = createContext<CartApi | null>(null);
const emptySubscribe = () => () => {};

export function CartProvider({ children }: { children: ReactNode }) {
  const client = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false), [accountLinked, setAccountLinked] = useState(false);
  const skipPersist = useRef(false);
  const { add, setQuantity, setVariant, remove, clear } = useCartMutations(setLines);

  if (client && !ready) {
    setLines(readStoredLines()); setReady(true);
  }

  useCartAccountSync(ready, lines, accountLinked, setLines, setAccountLinked, skipPersist);

  const count = lines.reduce((sum, line) => sum + line.quantity, 0);

  return <CartContext.Provider value={{ lines, ready, count, add, setQuantity, setVariant, remove, clear }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("El carrito solo está disponible dentro de la tienda.");
  return cart;
}
