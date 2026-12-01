"use client";

import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import type { SizeKind } from "@/lib/catalog";
import { persistCustomerCartAction, syncCustomerCartAction } from "@/server/customer-cart-actions";
import { readStoredLines, writeStoredLines, type CartLine } from "@/components/store/cart-state-storage";
import { useCartMutations } from "@/components/store/cart-state-mutations";

export type { CartLine } from "@/components/store/cart-state-storage";

type CartApi = {
  lines: CartLine[];
  ready: boolean;
  count: number;
  add: (sku: string, quantity?: number, variant?: string, sizeKind?: SizeKind) => void;
  setQuantity: (sku: string, variant: string, quantity: number) => void;
  setVariant: (sku: string, from: string, to: string, sizeKind?: SizeKind) => void;
  remove: (sku: string, variant: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartApi | null>(null);

const emptySubscribe = () => () => {};

export function CartProvider({ children }: { children: ReactNode }) {
  const client = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [accountLinked, setAccountLinked] = useState(false);
  const skipPersist = useRef(false);
  const { add, setQuantity, setVariant, remove, clear } = useCartMutations(setLines);

  if (client && !ready) {
    setLines(readStoredLines());
    setReady(true);
  }

  useEffect(() => {
    if (!ready) return;
    let cancelled = false;
    void syncCustomerCartAction(JSON.stringify(readStoredLines())).then((result) => {
      if (cancelled || !result.lines) return;
      skipPersist.current = true;
      setAccountLinked(true);
      setLines(result.lines);
      writeStoredLines(result.lines);
    });
    return () => {
      cancelled = true;
    };
  }, [ready]);

  useEffect(() => {
    if (!ready) return;
    if (skipPersist.current) {
      skipPersist.current = false;
      return;
    }
    writeStoredLines(lines);
    if (accountLinked) {
      void persistCustomerCartAction(JSON.stringify(lines));
    }
  }, [lines, ready, accountLinked]);

  const count = lines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <CartContext.Provider value={{ lines, ready, count, add, setQuantity, setVariant, remove, clear }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("El carrito solo está disponible dentro de la tienda.");
  return cart;
}