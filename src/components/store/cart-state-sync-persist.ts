"use client";

import { useEffect, type MutableRefObject } from "react";
import { persistCustomerCartAction } from "@/server/customer-cart-actions";
import { writeStoredLines, type CartLine } from "@/components/store/cart-state-storage";

export function useCartAccountPersist(ready: boolean, lines: CartLine[], accountLinked: boolean, skipPersist: MutableRefObject<boolean>) {
  useEffect(() => {
    if (!ready) return; if (skipPersist.current) { skipPersist.current = false; return; }
    writeStoredLines(lines); if (accountLinked) void persistCustomerCartAction(JSON.stringify(lines));
  }, [lines, ready, accountLinked, skipPersist]); }
