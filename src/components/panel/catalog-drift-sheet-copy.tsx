"use client";

import { useState } from "react";
import { catalogDriftSheetCopy } from "@/components/panel/catalog-drift-sheet-derived";

export function CatalogDriftSheetCopy({ text }: { text: string }) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);
  return (
    <>
      <button
        type="button"
        className="mt-2 inline-flex h-8 items-center justify-center rounded-[8px] border border-line bg-canvas px-2.5 text-[12px] font-semibold text-ink hover:bg-subtle"
        onClick={() => catalogDriftSheetCopy(text, setCopied)}
      >
        {copied === "ok" ? "Copiado" : "Copiar"}
      </button>
      {copied === "fail" ? <p role="alert" className="mt-1 text-[11px] font-semibold text-danger">No se pudo copiar.</p> : null}
    </>
  );
}
