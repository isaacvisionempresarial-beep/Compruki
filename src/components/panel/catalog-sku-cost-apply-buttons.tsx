"use client";

export function CatalogSkuCostApplyButtons({
  canManageCommerce,
  pending,
  dirty,
  countedLabel,
  outsideLabel,
  countedCount,
  outsideCount,
  onApply,
}: {
  canManageCommerce: boolean;
  pending: boolean;
  dirty: boolean;
  countedLabel: string;
  outsideLabel: string;
  countedCount: number;
  outsideCount: number;
  onApply: (scope: "cuentan" | "fuera") => void;
}) {
  if (!canManageCommerce) return null;
  return (
    <nav aria-label="Herramientas" className="mt-2 flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
      <button
        type="button"
        title="No toca a los que siguen fuera. El precio y el total guardado no cambian."
        disabled={pending || dirty || countedCount === 0}
        className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold ${
          pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
        }`}
        onClick={() => onApply("cuentan")}
      >
        {pending ? "…" : `Usar las cifras de hoy en ${countedLabel}`}
      </button>
      <button
        type="button"
        title="No los mete al margen ni a la utilidad. El precio y el total guardado no cambian."
        disabled={pending || dirty || outsideCount === 0}
        className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold ${
          pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
        }`}
        onClick={() => onApply("fuera")}
      >
        {pending ? "…" : `Usarlas en ${outsideLabel}`}
      </button>
    </nav>
  );
}
