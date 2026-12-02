"use client";

import { CartQuantityStepper } from "@/components/store/cart-quantity-stepper";
import { useCartQuantityDraft } from "@/components/store/cart-quantity-draft";

export function CartQuantityControl({ title, variantLabel, quantity, onQuantity }: { title: string; variantLabel: string; quantity: number; onQuantity: (amount: number) => void }) {
  const { draft, setDraft, valid } = useCartQuantityDraft(quantity);

  return (
    <div className="inline-flex items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cantidad</span>
      <CartQuantityStepper title={title} variantLabel={variantLabel} quantity={quantity} draft={draft} onDraftChange={setDraft} onQuantity={onQuantity} />
      {valid ? null : <span className="text-[11px] text-muted">1 a 5</span>}
    </div>
  );
}
