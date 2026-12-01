"use client";

import { useState } from "react";
import type { CustomerMessageDraft } from "@/server/agent-customer-draft";
import { whatsAppHref } from "@/lib/store-order";

export function OrderMessageDraftPanelBody({
  draft,
  phone,
}: {
  draft: CustomerMessageDraft;
  phone: string;
}) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);
  const waHref = draft.text ? whatsAppHref(phone, draft.text) : null;

  async function copyText() {
    if (!draft.text) return;
    try {
      await navigator.clipboard.writeText(draft.text);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
  }

  return (
    <div className="mt-2 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
        Fuente: {draft.via === "openai" ? "OpenAI" : "plantilla"}
        {draft.costEstimateCop > 0 ? ` · costo est. ${draft.costEstimateCop} COP` : ""}
      </p>
      <p className="mt-1.5 text-sm leading-5 text-ink whitespace-pre-wrap">{draft.text}</p>
      <nav aria-label="Herramientas" className="mt-2 flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="button"
          title="Copiarlo no envía el mensaje."
          onClick={copyText}
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          {copied === "ok" ? "Copiado" : "Copiar borrador"}
        </button>
        {waHref ? (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            title="Abre WhatsApp con el texto. Compruki no envía."
            className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Abrir WhatsApp
          </a>
        ) : null}
      </nav>
      {!waHref ? (
        <p className="mt-1 text-xs text-muted">
          Sin celular válido (10 dígitos que empiecen en 3) no se arma el enlace de WhatsApp.
        </p>
      ) : null}
      {copied === "ok" ? (
        <p role="status" className="mt-1 text-xs text-accent-strong">
          Listo para pegarlo. Desde aquí no se envía.
        </p>
      ) : null}
      {copied === "fail" ? (
        <p role="alert" className="mt-1 text-xs text-danger">
          No se pudo copiar.
        </p>
      ) : null}
    </div>
  );
}