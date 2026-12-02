"use client";

import { useState } from "react";

export function useCartQuantityDraft(quantity: number) {
  const [draft, setDraft] = useState(String(quantity)), [syncedQuantity, setSyncedQuantity] = useState(quantity);
  if (quantity !== syncedQuantity) { setSyncedQuantity(quantity); setDraft(String(quantity)); }
  const parsed = Number(draft);
  const valid = draft.trim() !== "" && Number.isInteger(parsed) && parsed >= 1 && parsed <= 5;
  return { draft, setDraft, valid };
}
