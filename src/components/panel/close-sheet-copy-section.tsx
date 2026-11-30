"use client";

import { useState } from "react";
import { closeSheetCopyText } from "@/components/panel/close-sheet-shared";

export function CloseSheetCopySection({ fieldId, text }: { fieldId: string; text: string }) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);
  const [showAll, setShowAll] = useState(false);

  async function copy() {
    const ok = await closeSheetCopyText(text);
    setCopied(ok ? "ok" : "fail");
  }

  return (
    <div className="elevate-1 mt-2 rounded-[14px] border border-dashed border-line bg-card px-3 py-2.5">
      <p className="text-sm font-semibold">¿Pegar el cierre completo?</p>
      <p className="mt-0.5 text-xs leading-5 text-muted">
        Opcional. El resumen de arriba ya se puede leer. Usa esto solo si lo vas a pegar en otro lado.
      </p>
      <nav aria-label="Consulta" className="mt-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          title="No crea el pedido en Dropi."
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
          onClick={() => void copy()}
        >
          {copied === "ok" ? "Cierre copiado" : "Copiar cierre completo"}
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
          id={fieldId}
          readOnly
          rows={8}
          value={text}
          className="mt-2 min-h-32 w-full rounded-[10px] border border-line bg-canvas px-3 py-2 text-sm leading-5 text-ink focus:border-accent focus:outline-none"
        />
      ) : (
        <textarea id={fieldId} readOnly hidden value={text} aria-hidden="true" tabIndex={-1} />
      )}
      {copied === "ok" ? (
        <p role="status" className="mt-2 text-sm text-accent-strong">
          Listo para pegarlo a mano. No cambia pedidos ni crea Dropi.
        </p>
      ) : null}
      {copied === "fail" ? (
        <p role="alert" className="mt-2 text-sm font-semibold text-danger">
          No se pudo copiar. Intenta de nuevo.
        </p>
      ) : null}
    </div>
  );
}