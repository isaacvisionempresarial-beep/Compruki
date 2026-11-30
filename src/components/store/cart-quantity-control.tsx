"use client";

import { useState } from "react";

export function CartQuantityControl({
  title,
  variantLabel,
  quantity,
  onQuantity,
}: {
  title: string;
  variantLabel: string;
  quantity: number;
  onQuantity: (amount: number) => void;
}) {
  const [draft, setDraft] = useState(String(quantity));
  const [syncedQuantity, setSyncedQuantity] = useState(quantity);
  if (quantity !== syncedQuantity) {
    setSyncedQuantity(quantity);
    setDraft(String(quantity));
  }
  const parsed = Number(draft);
  const valid = draft.trim() !== "" && Number.isInteger(parsed) && parsed >= 1 && parsed <= 5;

  return (
    <div className="inline-flex items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cantidad</span>
      <div className="inline-flex h-8 items-stretch overflow-hidden rounded-[8px] border border-line bg-canvas">
        <button
          type="button"
          className="inline-flex w-8 items-center justify-center text-sm text-muted hover:bg-accent-tint"
          aria-label={`Disminuir cantidad de ${title}${variantLabel ? `, ${variantLabel}` : ""}`}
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
            setDraft(next);
            const amount = Number(next);
            if (next !== "" && Number.isInteger(amount) && amount >= 1 && amount <= 5) onQuantity(amount);
          }}
          onBlur={() => setDraft(String(quantity))}
          className="w-8 border-0 bg-transparent text-center text-sm font-bold tabular-nums outline-none"
          title="Cambiarla no registra pedido ni cobra."
          aria-label={`Cantidad de ${title}${variantLabel ? `, ${variantLabel}` : ""}`}
        />
        <button
          type="button"
          className="inline-flex w-8 items-center justify-center text-sm text-muted hover:bg-accent-tint"
          aria-label={`Aumentar cantidad de ${title}${variantLabel ? `, ${variantLabel}` : ""}`}
          title="Cambiarla no registra pedido ni cobra."
          onClick={() => onQuantity(Math.min(5, quantity + 1))}
        >
          +
        </button>
      </div>
      {valid ? null : <span className="text-[11px] text-muted">1 a 5</span>}
    </div>
  );
}