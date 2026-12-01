"use client";

import { useState } from "react";
import { CartQuantityStepper } from "@/components/store/cart-quantity-stepper";

export function CartQuantityControl({
  title,
  variantLabel,
  quantity,
  onQuantity,
}: {
  title: string;
  variantLabel: string;
  quantity: number;
  onQuantity: (amount: number) => void;
}) {
  const [draft, setDraft] = useState(String(quantity));
  const [syncedQuantity, setSyncedQuantity] = useState(quantity);
  if (quantity !== syncedQuantity) {
    setSyncedQuantity(quantity);
    setDraft(String(quantity));
  }
  const parsed = Number(draft);
  const valid = draft.trim() !== "" && Number.isInteger(parsed) && parsed >= 1 && parsed <= 5;

  return (
    <div className="inline-flex items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cantidad</span>
      <CartQuantityStepper
        title={title}
        variantLabel={variantLabel}
        quantity={quantity}
        draft={draft}
        onDraftChange={setDraft}
        onQuantity={onQuantity}
      />
      {valid ? null : <span className="text-[11px] text-muted">1 a 5</span>}
    </div>
  );
}
