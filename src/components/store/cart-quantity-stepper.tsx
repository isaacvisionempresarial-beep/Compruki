"use client";

import { CART_QTY_HARD_MAX } from "@/lib/catalog-stock";
import { CartQuantityStepButton } from "@/components/store/cart-quantity-step-button";
import { CartQuantityStepperInput } from "@/components/store/cart-quantity-stepper-input";

export function CartQuantityStepper({
  title,
  variantLabel,
  quantity,
  draft,
  onDraftChange,
  onQuantity,
  maxQty = CART_QTY_HARD_MAX,
}: {
  title: string;
  variantLabel: string;
  quantity: number;
  draft: string;
  onDraftChange: (value: string) => void;
  onQuantity: (amount: number) => void;
  maxQty?: number;
}) {
  const cap = Math.max(1, Math.min(CART_QTY_HARD_MAX, Math.floor(maxQty) || CART_QTY_HARD_MAX));
  const label = `${title}${variantLabel ? `, ${variantLabel}` : ""}`;
  return (
    <div className="inline-flex h-8 items-stretch overflow-hidden rounded-[8px] border border-line bg-canvas">
      <CartQuantityStepButton action="Disminuir" label={label} onClick={() => onQuantity(Math.max(1, quantity - 1))}>
        −
      </CartQuantityStepButton>
      <CartQuantityStepperInput
        label={label}
        quantity={quantity}
        draft={draft}
        onDraftChange={onDraftChange}
        onQuantity={onQuantity}
        maxQty={cap}
      />
      <CartQuantityStepButton action="Aumentar" label={label} onClick={() => onQuantity(Math.min(cap, quantity + 1))}>
        +
      </CartQuantityStepButton>
    </div>
  );
}
