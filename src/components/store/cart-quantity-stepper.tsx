"use client";
import { CartQuantityStepButton } from "@/components/store/cart-quantity-step-button";
import { CartQuantityStepperInput } from "@/components/store/cart-quantity-stepper-input";
export function CartQuantityStepper({ title, variantLabel, quantity, draft, onDraftChange, onQuantity }: {
  title: string; variantLabel: string; quantity: number; draft: string; onDraftChange: (value: string) => void; onQuantity: (amount: number) => void; }) {
  const label = `${title}${variantLabel ? `, ${variantLabel}` : ""}`;
  return (
    <div className="inline-flex h-8 items-stretch overflow-hidden rounded-[8px] border border-line bg-canvas">
      <CartQuantityStepButton action="Disminuir" label={label} onClick={() => onQuantity(Math.max(1, quantity - 1))}>−</CartQuantityStepButton>
      <CartQuantityStepperInput label={label} quantity={quantity} draft={draft} onDraftChange={onDraftChange} onQuantity={onQuantity} />
      <CartQuantityStepButton action="Aumentar" label={label} onClick={() => onQuantity(Math.min(5, quantity + 1))}>+</CartQuantityStepButton>
    </div>
  );
}
