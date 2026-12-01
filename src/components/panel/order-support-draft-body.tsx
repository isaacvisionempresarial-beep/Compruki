"use client";

import { useState } from "react";
import type { SupportResolutionDraft } from "@/server/agent-support-draft";
import { whatsAppHref } from "@/lib/store-order";

export function OrderSupportDraftBody({
  draft,
  phone,
}: {
  draft: SupportResolutionDraft;
  phone: string;
}) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);
  const waHref = draft.customerNote ? whatsAppHref(phone, draft.customerNote) : null;

  async function copyNote() {
    if (!draft.customerNote) return;
    try {
      await navigator.clipboard.writeText(draft.customerNote);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
  }

  return (
    <div className="mt-2 space-y-2 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
        Fuente: {draft.via === "openai" ? "OpenAI" : "plantilla"}
        {draft.costEstimateCop > 0 ? ` · costo est. ${draft.costEstimateCop} COP` : ""}
      </p>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pasos internos</p>
        <ul className="mt-1 space-y-1.5 text-sm text-muted">
          {draft.bullets.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Aviso al cliente</p>
        <p className="mt-1 text-sm leading-5 text-ink whitespace-pre-wrap">{draft.customerNote}</p>
      </div>
      <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="button"
          title="Copiarlo no envía el mensaje."
          onClick={copyNote}
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          {copied === "ok" ? "Aviso copiado" : "Copiar aviso"}
        </button>
        {waHref ? (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            title="Abre WhatsApp con el aviso. Compruki no envía ni resuelve."
            className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Abrir WhatsApp
          </a>
        ) : null}
      </nav>
      {!waHref ? (
        <p className="text-xs text-muted">
          Sin celular válido (10 dígitos que empiecen en 3) no se arma el enlace de WhatsApp.
        </p>
      ) : null}
      {copied === "ok" ? (
        <p role="status" className="text-xs text-accent-strong">
          Listo para pegarlo. Desde aquí no se envía ni se resuelve.
        </p>
      ) : null}
      {copied === "fail" ? (
        <p role="alert" className="text-xs text-danger">
          No se pudo copiar.
        </p>
      ) : null}
    </div>
  );
}