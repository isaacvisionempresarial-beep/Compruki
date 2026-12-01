"use client";

import { useState } from "react";

export function DispatchSheetBulk({
  text,
  copiedId,
  failedId,
  onCopy,
}: {
  text: string;
  copiedId: string | null;
  failedId: string | null;
  onCopy: (id: string, value: string) => void;
}) {
  const [showAll, setShowAll] = useState(false);

  return (
    <div className="elevate-1 rounded-[14px] border border-dashed border-line bg-card px-3 py-2.5">
      <p className="text-sm font-semibold">¿Pegar todos juntos?</p>
      <p className="mt-0.5 text-xs leading-5 text-muted">Opcional. Con muchos pedidos es más claro copiar uno por uno.</p>
      <nav aria-label="Hoja completa" className="mt-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold hover:bg-subtle"
          onClick={() => void onCopy("all", text)}
        >
          {copiedId === "all" ? "Hoja completa copiada" : "Copiar todos"}
        </button>
        <button
          type="button"
          className="inline-flex h-9 items-center rounded-[10px] px-3 text-sm font-semibold text-muted underline-offset-2 hover:underline"
          onClick={() => setShowAll((value) => !value)}
        >
          {showAll ? "Ocultar texto" : "Ver texto completo"}
        </button>
      </nav>
      {showAll ? (
        <textarea
          id="hoja-despacho"
          readOnly
          rows={8}
          value={text}
          title="Leerlo no envía el pedido ni cobra. El total guardado no cambia."
          className="mt-2 min-h-32 w-full rounded-[10px] border border-line bg-canvas px-3 py-2 text-sm leading-5 text-ink focus:border-accent focus:outline-none"
        />
      ) : null}
      {failedId === "all" ? (
        <p role="alert" className="mt-2 text-sm font-semibold text-danger">
          No se pudo copiar. Intenta de nuevo.
        </p>
      ) : null}
    </div>
  );
}