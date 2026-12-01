"use client";

import { useState } from "react";
import { attentionSheetCopyText } from "@/components/panel/attention-sheet-shared";

export function AttentionSheetFullCopy({ fullText }: { fullText: string }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const [showAll, setShowAll] = useState(false);

  async function copy() {
    const ok = await attentionSheetCopyText(fullText);
    setCopied(ok);
    setFailed(!ok);
  }

  return (
    <div className="elevate-1 rounded-[14px] border border-dashed border-line bg-card px-3 py-2.5">
      <p className="text-sm font-semibold">¿Necesitas pegar toda la cola de una vez?</p>
      <p className="mt-0.5 text-xs leading-5 text-muted">
        Solo si vas a pegar el listado completo en otro lado. Con muchos pedidos conviene copiar uno por uno.
      </p>
      <nav aria-label="Cola completa" className="mt-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold hover:bg-subtle"
          onClick={() => void copy()}
        >
          {copied ? "Cola completa copiada" : "Copiar cola completa"}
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
          readOnly
          rows={8}
          value={fullText}
          title="Leerlo no envía el mensaje ni cambia el total guardado."
          className="mt-2 min-h-32 w-full rounded-[10px] border border-line bg-canvas px-3 py-2 text-sm leading-5 text-ink focus:border-accent focus:outline-none"
        />
      ) : null}
      {failed ? (
        <p role="alert" className="mt-2 text-sm font-semibold text-danger">
          No se pudo copiar. Intenta de nuevo.
        </p>
      ) : null}
    </div>
  );
}