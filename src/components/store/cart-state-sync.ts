"use client";

import { useEffect, type Dispatch, type MutableRefObject, type SetStateAction } from "react";
import { syncCustomerCartAction } from "@/server/customer-cart-actions";
import { readStoredLines, writeStoredLines, type CartLine } from "@/components/store/cart-state-storage";
import { useCartAccountPersist } from "@/components/store/cart-state-sync-persist";

export function useCartAccountSync(ready: boolean, lines: CartLine[], accountLinked: boolean, setLines: Dispatch<SetStateAction<CartLine[]>>, setAccountLinked: Dispatch<SetStateAction<boolean>>, skipPersist: MutableRefObject<boolean>) {
  useEffect(() => {
    if (!ready) return; let cancelled = false;
    void syncCustomerCartAction(JSON.stringify(readStoredLines())).then((result) => { if (cancelled || !result.lines) return; skipPersist.current = true; setAccountLinked(true); setLines(result.lines); writeStoredLines(result.lines); });
    return () => { cancelled = true; };
  }, [ready, setAccountLinked, setLines, skipPersist]);
  useCartAccountPersist(ready, lines, accountLinked, skipPersist);
}
