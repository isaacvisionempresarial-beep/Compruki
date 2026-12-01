"use client";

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
      <input
        type="text"
        inputMode="numeric"
        pattern="[1-5]"
        autoComplete="off"
        value={draft}
        onChange={(event) => {
          const next = event.target.value.replace(/\D/g, "").slice(0, 1);
          onDraftChange(next);
          const amount = Number(next);
          if (next !== "" && Number.isInteger(amount) && amount >= 1 && amount <= 5) onQuantity(amount);
        }}
        onBlur={() => onDraftChange(String(quantity))}
        className="w-8 border-0 bg-transparent text-center text-sm font-bold tabular-nums outline-none"
        title="Cambiarla no registra pedido ni cobra."
        aria-label={`Cantidad de ${label}`}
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
