"use client";

import { buttonTone } from "@/components/panel/order-panel-shared-primitives";

export function ReasonActionTools({
  label,
  tone,
  pending,
  canApply,
}: {
  label: string;
  tone: keyof typeof buttonTone;
  pending: boolean;
  canApply: boolean;
}) {
  return (
    <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
      <button
        type="submit"
        title="No cambia el total guardado ni cobra en esta pantalla."
        disabled={pending || !canApply}
        className={`inline-flex h-9 items-center justify-center rounded-[10px] px-3 text-sm font-semibold ${
          pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
        } ${buttonTone[tone]}`}
      >
        {label}
      </button>
    </nav>
  );
}
