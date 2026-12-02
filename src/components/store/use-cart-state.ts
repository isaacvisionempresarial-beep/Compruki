"use client";
import { useRef, useState, useSyncExternalStore } from "react";
import { readStoredLines, type CartLine } from "@/components/store/cart-state-storage";
import { useCartMutations } from "@/components/store/cart-state-mutations";
import { useCartAccountSync } from "@/components/store/cart-state-sync";
const emptySubscribe = () => () => {};
export function useCartState() {
  const client = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [lines, setLines] = useState<CartLine[]>([]), [ready, setReady] = useState(false), [accountLinked, setAccountLinked] = useState(false);
  const skipPersist = useRef(false), { add, setQuantity, setVariant, remove, clear } = useCartMutations(setLines);
  if (client && !ready) { setLines(readStoredLines()); setReady(true); }
  useCartAccountSync(ready, lines, accountLinked, setLines, setAccountLinked, skipPersist);
  return { lines, ready, count: lines.reduce((sum, line) => sum + line.quantity, 0), add, setQuantity, setVariant, remove, clear };
}
