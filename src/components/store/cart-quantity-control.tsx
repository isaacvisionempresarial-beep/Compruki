"use client";

import { CART_QTY_HARD_MAX } from "@/lib/catalog-stock";
import { CartQuantityStepper } from "@/components/store/cart-quantity-stepper";
import { useCartQuantityDraft } from "@/components/store/cart-quantity-draft";

export function CartQuantityControl({
  title,
  variantLabel,
  quantity,
  onQuantity,
  maxQty = CART_QTY_HARD_MAX,
}: {
  title: string;
  variantLabel: string;
  quantity: number;
  onQuantity: (amount: number) => void;
  maxQty?: number;
}) {
  const { draft, setDraft, valid, maxQty: cap } = useCartQuantityDraft(quantity, maxQty);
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
        maxQty={cap}
      />
      {valid ? null : <span className="text-[11px] text-muted">1 a {cap}</span>}
    </div>
  );
}
