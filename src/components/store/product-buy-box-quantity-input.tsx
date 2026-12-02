import { parseQuantityInput } from "@/components/store/product-buy-box-quantity-parse";
type Props = { quantity: number; onQuantityChange: (value: number) => void };

export function ProductBuyBoxQuantityInput({ quantity, onQuantityChange }: Props) {
  return (
    <input
      id="cantidad" title="Cambiarla no registra pedido ni cobra." type="text"
      inputMode="numeric" pattern="[1-5]" autoComplete="off" value={quantity}
      onChange={(event) => onQuantityChange(parseQuantityInput(event.target.value))}
      className="w-8 shrink-0 border-0 bg-card text-center text-sm font-bold tabular-nums outline-none [appearance:textfield]"
      aria-valuemin={1} aria-valuemax={5} aria-valuenow={quantity} role="spinbutton"
    />
  );
}
