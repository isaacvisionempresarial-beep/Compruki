"use client";
import { useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { readStoredLines, type CartLine } from "@/components/store/cart-state-storage";
import { useCartMutations } from "@/components/store/cart-state-mutations";
import { useCartAccountSync } from "@/components/store/cart-state-sync";
import { CartContext } from "@/components/store/cart-state-context";
export { useCart } from "@/components/store/cart-state-context";
export type { CartLine } from "@/components/store/cart-state-storage";
const emptySubscribe = () => () => {};
export function CartProvider({ children }: { children: ReactNode }) {
  const client = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [lines, setLines] = useState<CartLine[]>([]), [ready, setReady] = useState(false), [accountLinked, setAccountLinked] = useState(false);
  const skipPersist = useRef(false), { add, setQuantity, setVariant, remove, clear } = useCartMutations(setLines);
  if (client && !ready) { setLines(readStoredLines()); setReady(true); }
  useCartAccountSync(ready, lines, accountLinked, setLines, setAccountLinked, skipPersist);
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  return <CartContext.Provider value={{ lines, ready, count, add, setQuantity, setVariant, remove, clear }}>{children}</CartContext.Provider>;
}
