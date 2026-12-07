import { CART_QTY_HARD_MAX } from "@/lib/catalog-stock";
import { parseQuantityInput } from "@/components/store/product-buy-box-quantity-parse";

type Props = {
  quantity: number;
  onQuantityChange: (value: number) => void;
  maxQty?: number;
};

export function ProductBuyBoxQuantityInput({
  quantity,
  onQuantityChange,
  maxQty = CART_QTY_HARD_MAX,
}: Props) {
  const cap = Math.max(1, Math.min(CART_QTY_HARD_MAX, Math.floor(maxQty) || CART_QTY_HARD_MAX));
  return (
    <input
      id="cantidad"
      type="text"
      inputMode="numeric"
      pattern={`[1-${cap}]`}
      autoComplete="off"
      value={quantity}
      onChange={(event) => onQuantityChange(parseQuantityInput(event.target.value, cap))}
      className="w-8 shrink-0 border-0 bg-card text-center text-sm font-bold tabular-nums outline-none [appearance:textfield]"
      aria-valuemin={1}
      aria-valuemax={cap}
      aria-valuenow={quantity}
      role="spinbutton"
    />
  );
}
