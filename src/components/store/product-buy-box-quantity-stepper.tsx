import { ProductBuyBoxQuantityInput } from "@/components/store/product-buy-box-quantity-input";

type Props = { quantity: number; onQuantityChange: (value: number) => void };

export function ProductBuyBoxQuantityStepper({ quantity, onQuantityChange }: Props) {
  return (
    <div className="inline-flex h-9 items-stretch overflow-hidden rounded-[10px] border border-line bg-card focus-within:border-accent focus-within:shadow-[0_0_0_3px_rgba(37,199,165,0.12)]">
      <button
        type="button"
        className="inline-flex w-9 shrink-0 items-center justify-center border-0 bg-card text-base leading-none text-muted hover:bg-accent-tint focus-visible:bg-accent-tint"
        aria-label="Disminuir cantidad"
        title="Cambiarla no registra pedido ni cobra."
        onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
      >
        −
      </button>
      <ProductBuyBoxQuantityInput quantity={quantity} onQuantityChange={onQuantityChange} />
      <button
        type="button"
        className="inline-flex w-9 shrink-0 items-center justify-center border-0 bg-card text-base leading-none text-muted hover:bg-accent-tint focus-visible:bg-accent-tint"
        aria-label="Aumentar cantidad"
        title="Cambiarla no registra pedido ni cobra."
        onClick={() => onQuantityChange(Math.min(5, quantity + 1))}
      >
        +
      </button>
    </div>
  );
}
