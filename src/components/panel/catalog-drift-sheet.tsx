"use client";

import { useState } from "react";

export function CatalogDriftSheet({ text }: { text: string }) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);
  if (!text) return null;

  function copy() {
    const node = document.getElementById("catalogo-fichas-distintas");
    if (!(node instanceof HTMLTextAreaElement)) return;
    node.focus();
    node.select();
    let copiedByCommand = false;
    try {
      copiedByCommand = document.execCommand("copy");
    } catch {
      copiedByCommand = false;
    }
    if (copiedByCommand) {
      setCopied("ok");
      return;
    }
    void navigator.clipboard.writeText(text).then(
      () => setCopied("ok"),
      () => setCopied("fail"),
    );
  }

  return (
    <details className="elevate-1 mt-2 rounded-[12px] border border-line bg-card px-3 py-2">
      <summary id="catalogo-fichas-distintas-titulo" className="cursor-pointer text-[11px] font-semibold text-ink">
        Copiar fichas con otra cifra
      </summary>
      <label className="mt-2 block text-[11px] font-semibold" htmlFor="catalogo-fichas-distintas">
        Texto
        <textarea
          id="catalogo-fichas-distintas"
          readOnly
          rows={5}
          value={text}
          className="mt-1 min-h-24 w-full rounded-[8px] border border-line bg-canvas px-2.5 py-1.5 text-[12px] leading-5 font-normal text-ink focus:border-accent focus:outline-none"
        />
      </label>
      <button
        type="button"
        className="mt-2 inline-flex h-8 items-center justify-center rounded-[8px] border border-line bg-canvas px-2.5 text-[12px] font-semibold text-ink hover:bg-subtle"
        onClick={copy}
      >
        {copied === "ok" ? "Copiado" : "Copiar"}
      </button>
      {copied === "fail" ? (
        <p role="alert" className="mt-1 text-[11px] font-semibold text-danger">
          No se pudo copiar.
        </p>
      ) : null}
    </details>
  );
}