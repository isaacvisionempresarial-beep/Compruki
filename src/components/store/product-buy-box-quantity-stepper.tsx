import { CART_QTY_HARD_MAX } from "@/lib/catalog-stock";
import { ProductBuyBoxQuantityInput } from "@/components/store/product-buy-box-quantity-input";

type Props = {
  quantity: number;
  onQuantityChange: (value: number) => void;
  maxQty?: number;
};

export function ProductBuyBoxQuantityStepper({
  quantity,
  onQuantityChange,
  maxQty = CART_QTY_HARD_MAX,
}: Props) {
  const cap = Math.max(1, Math.min(CART_QTY_HARD_MAX, Math.floor(maxQty) || CART_QTY_HARD_MAX));
  return (
    <div className="inline-flex h-11 items-stretch overflow-hidden rounded-full border border-line bg-card focus-within:border-accent focus-within:shadow-[0_0_0_3px_rgba(37,199,165,0.12)]">
      <button
        type="button"
        aria-label="Disminuir cantidad"
        onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
        className="inline-flex w-11 shrink-0 items-center justify-center border-0 bg-card text-lg leading-none text-ink hover:bg-accent-tint focus-visible:bg-accent-tint"
      >
        −
      </button>
      <ProductBuyBoxQuantityInput quantity={quantity} onQuantityChange={onQuantityChange} maxQty={cap} />
      <button
        type="button"
        aria-label="Aumentar cantidad"
        onClick={() => onQuantityChange(Math.min(cap, quantity + 1))}
        className="inline-flex w-11 shrink-0 items-center justify-center border-0 bg-card text-lg leading-none text-ink hover:bg-accent-tint focus-visible:bg-accent-tint"
      >
        +
      </button>
    </div>
  );
}
