"use client";

import { CartQuantityStepperInput } from "@/components/store/cart-quantity-stepper-input";

export function CartQuantityStepper({
  title,
  variantLabel,
  quantity,
  draft,
  onDraftChange,
  onQuantity,
}: {
  title: string;
  variantLabel: string;
  quantity: number;
  draft: string;
  onDraftChange: (value: string) => void;
  onQuantity: (amount: number) => void;
}) {
  const label = `${title}${variantLabel ? `, ${variantLabel}` : ""}`;
  return (
    <div className="inline-flex h-8 items-stretch overflow-hidden rounded-[8px] border border-line bg-canvas">
      <button
        type="button"
        className="inline-flex w-8 items-center justify-center text-sm text-muted hover:bg-accent-tint"
        aria-label={`Disminuir cantidad de ${label}`}
        title="Cambiarla no registra pedido ni cobra."
        onClick={() => onQuantity(Math.max(1, quantity - 1))}
      >
        −
      </button>
      <CartQuantityStepperInput
        label={label}
        quantity={quantity}
        draft={draft}
        onDraftChange={onDraftChange}
        onQuantity={onQuantity}
      />
      <button
        type="button"
        className="inline-flex w-8 items-center justify-center text-sm text-muted hover:bg-accent-tint"
        aria-label={`Aumentar cantidad de ${label}`}
        title="Cambiarla no registra pedido ni cobra."
        onClick={() => onQuantity(Math.min(5, quantity + 1))}
      >
        +
      </button>
    </div>
  );
}
