export function ProductBuyBoxQuantityField({
  quantity,
  onQuantityChange,
}: {
  quantity: number;
  onQuantityChange: (value: number) => void;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <label className="mb-1.5 block text-xs font-extrabold" htmlFor="cantidad">
          Cantidad
        </label>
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
        <p className="mt-1 text-xs leading-5 text-muted">Cambiarla no registra pedido ni cobra.</p>
      </div>
      <div className="pb-1 text-xs leading-5 text-muted">
        <p className="font-extrabold text-ink">Envío aparte</p>
        <p>Según tu ciudad y dirección. Sin fecha prometida. No se cobra aquí.</p>
      </div>
    </div>
  );
}