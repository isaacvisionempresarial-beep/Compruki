"use client";

import Link from "next/link";
import { orderFocusHref } from "@/lib/store-order";
import type { SkuCostState } from "@/server/store-actions";

export function SkuCostApplyActions({
  canManageCommerce,
  pending,
  dirty,
  countedLabel,
  outsideLabel,
  countedCount,
  outsideCount,
  savedCostNumbers,
  state,
  onApply,
}: {
  canManageCommerce: boolean;
  pending: boolean;
  dirty: boolean;
  countedLabel: string;
  outsideLabel: string;
  countedCount: number;
  outsideCount: number;
  savedCostNumbers: string[];
  state: SkuCostState;
  onApply: (scope: "cuentan" | "fuera") => void;
}) {
  return (
    <>
      {savedCostNumbers.length > 0 ? (
        <p className="mt-1 text-sm leading-5">
          {savedCostNumbers.map((number) => (
            <Link key={number} href={orderFocusHref(number)} className="mr-2 font-semibold text-accent-strong">
              {number}
            </Link>
          ))}
        </p>
      ) : null}
      {state.error ? (
        <p role="alert" className="mt-1 text-sm font-semibold text-danger">
          {state.error}
        </p>
      ) : null}
      {state.saved > 0 ? (
        <p role="status" className="mt-1 text-sm text-accent-strong">
          {state.scope === "fuera"
            ? `Quedó anotado en ${state.saved === 1 ? "1 pedido que sigue fuera" : `${state.saved} pedidos que siguen fuera`}. No entran al margen ni a la utilidad. El precio y el total guardado no cambiaron.`
            : `Quedó anotado en ${state.saved === 1 ? "1 pedido que ya cuenta" : `${state.saved} pedidos que ya cuentan`}. Los que siguen fuera no cambiaron. El precio y el total guardado no cambiaron.`}
        </p>
      ) : null}
      {canManageCommerce ? (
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
      ) : null}
    </>
  );
}