"use client";

import { useEffect } from "react";
import { useCart } from "@/components/store/cart-state";

export function useConfirmationScreenClear(justPlaced: boolean, repeated: boolean) {
  const { clear } = useCart();
  useEffect(() => {
    if (justPlaced || repeated) clear();
  }, [clear, justPlaced, repeated]);
}
