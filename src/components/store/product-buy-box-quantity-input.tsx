type Props = { quantity: number; onQuantityChange: (value: number) => void };

export function ProductBuyBoxQuantityInput({ quantity, onQuantityChange }: Props) {
  return (
    <input
      id="cantidad"
      title="Cambiarla no registra pedido ni cobra."
      type="text"
      inputMode="numeric"
      pattern="[1-5]"
      autoComplete="off"
      value={quantity}
      onChange={(event) => {
        const digits = event.target.value.replace(/\D/g, "");
        if (!digits) {
          onQuantityChange(1);
          return;
        }
        onQuantityChange(Math.min(5, Math.max(1, Number(digits.slice(-1)) || 1)));
      }}
      className="w-8 shrink-0 border-0 bg-card text-center text-sm font-bold tabular-nums outline-none [appearance:textfield]"
      aria-valuemin={1}
      aria-valuemax={5}
      aria-valuenow={quantity}
      role="spinbutton"
    />
  );
}
