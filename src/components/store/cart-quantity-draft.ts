"use client";

import { useState } from "react";
import { CART_QTY_HARD_MAX } from "@/lib/catalog-stock";

export function useCartQuantityDraft(quantity: number, maxQty = CART_QTY_HARD_MAX) {
  const cap = Math.max(1, Math.min(CART_QTY_HARD_MAX, Math.floor(maxQty) || CART_QTY_HARD_MAX));
  const [draft, setDraft] = useState(String(quantity));
  const [syncedQuantity, setSyncedQuantity] = useState(quantity);
  if (quantity !== syncedQuantity) {
    setSyncedQuantity(quantity);
    setDraft(String(quantity));
  }
  const parsed = Number(draft);
  const valid = draft.trim() !== "" && Number.isInteger(parsed) && parsed >= 1 && parsed <= cap;
  return { draft, setDraft, valid, maxQty: cap };
}
