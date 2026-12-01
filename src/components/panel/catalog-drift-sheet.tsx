"use client";

import { CatalogDriftSheetCopy } from "@/components/panel/catalog-drift-sheet-copy";

export function CatalogDriftSheet({ text }: { text: string }) {
  if (!text) return null;

  return (
    <details className="elevate-1 mt-2 rounded-[12px] border border-line bg-card px-3 py-2">
      <summary id="catalogo-fichas-distintas-titulo" className="cursor-pointer text-[11px] font-semibold text-ink">
        Copiar fichas con otra cifra
      </summary>
      <label className="mt-2 block text-[11px] font-semibold" htmlFor="catalogo-fichas-distintas">
        Texto
        <textarea
          id="catalogo-fichas-distintas" readOnly rows={5} value={text}
          className="mt-1 min-h-24 w-full rounded-[8px] border border-line bg-canvas px-2.5 py-1.5 text-[12px] leading-5 font-normal text-ink focus:border-accent focus:outline-none"
        />
      </label>
      <CatalogDriftSheetCopy text={text} />
    </details>
  );
}
