"use client";

import { formatCop } from "@/lib/format";
import { type CustomerOrder } from "@/lib/store-order";

export function CustomerSizeFormFooter({
  order,
  hint,
  preview,
  error,
  pending,
  canSave,
  saveLabel,
}: {
  order: CustomerOrder;
  hint: string;
  preview: string | null;
  error: string | null;
  pending: boolean;
  canSave: boolean;
  saveLabel: string;
}) {
  return (
    <>
      <p className="mt-3 flex justify-between border-t border-line pt-3 font-extrabold">
        <span>Total al recibir</span>
        <span className="tabular-nums">{formatCop(order.total)}</span>
      </p>
      <p className="mt-2 text-xs leading-5 text-muted">{hint}</p>
      {preview ? <p className="mt-2 text-sm leading-5 text-ink">{preview}</p> : null}
      {error ? (
        <p role="alert" className="mt-2 text-sm font-semibold text-danger">
          {error}
        </p>
      ) : null}
      <nav aria-label="Herramientas" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="submit"
          title="Guardarla no cambia el total guardado ni cobra."
          disabled={pending || !canSave}
          className={`inline-flex h-9 scroll-mb-24 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
            pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed disabled:opacity-55"
          }`}
        >
          {pending ? "Guardando…" : saveLabel}
        </button>
      </nav>
    </>
  );
}
