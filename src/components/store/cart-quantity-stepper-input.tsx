"use client";

export function CartQuantityStepperInput({
  label,
  quantity,
  draft,
  onDraftChange,
  onQuantity,
}: {
  label: string;
  quantity: number;
  draft: string;
  onDraftChange: (value: string) => void;
  onQuantity: (amount: number) => void;
}) {
  return (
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
  );
}
