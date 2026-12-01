"use client";

import { type Period } from "@/lib/demo-data";
import { closePhrase, type CloseBasis } from "@/lib/store-order";

export function ProfitabilityResultsPanelEmpty({
  wider,
  basis,
  noMatch,
}: {
  wider: Period | null;
  basis: CloseBasis;
  noMatch?: boolean;
}) {
  return (
    <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
      <p className="mt-0.5 text-sm text-muted">
        {noMatch
          ? "Ningún producto coincide con la búsqueda."
          : `En este período no hay pedidos confirmados ni devueltos.${wider ? ` En ${closePhrase(wider, basis)} sí hay.` : ""}`}
      </p>
    </div>
  );
}
