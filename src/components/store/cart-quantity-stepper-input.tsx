"use client";

import { CART_QTY_HARD_MAX } from "@/lib/catalog-stock";

type Props = {
  label: string;
  quantity: number;
  draft: string;
  onDraftChange: (value: string) => void;
  onQuantity: (amount: number) => void;
  maxQty?: number;
};

export function CartQuantityStepperInput({
  label,
  quantity,
  draft,
  onDraftChange,
  onQuantity,
  maxQty = CART_QTY_HARD_MAX,
}: Props) {
  const cap = Math.max(1, Math.min(CART_QTY_HARD_MAX, Math.floor(maxQty) || CART_QTY_HARD_MAX));
  return (
    <input
      type="text"
      inputMode="numeric"
      pattern={`[1-${cap}]`}
      autoComplete="off"
      value={draft}
      onChange={(event) => {
        const next = event.target.value.replace(/\D/g, "").slice(0, 1);
        const amount = Number(next);
        onDraftChange(next);
        if (next !== "" && Number.isInteger(amount) && amount >= 1 && amount <= cap) onQuantity(amount);
      }}
      onBlur={() => onDraftChange(String(quantity))}
      className="w-8 border-0 bg-transparent text-center text-sm font-bold tabular-nums outline-none"
      aria-label={`Cantidad de ${label}`}
    />
  );
}
