"use client";

import { useState } from "react";
import type { CampaignDraft } from "@/server/agent-campaign-draft";

export function CampaignDraftPanelResult({ draft }: { draft: CampaignDraft }) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);

  async function copyPack() {
    const text = [
      draft.headline,
      draft.primaryText,
      `CTA: ${draft.cta}`,
      "",
      `Hipótesis: ${draft.hypothesis}`,
      `Audiencia (pista): ${draft.audienceHint}`,
      draft.budgetNote,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
  }

  return (
    <div className="elevate-1 mt-3 space-y-2 rounded-[14px] border border-line bg-card px-4 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
        Fuente: {draft.via === "openai" ? "OpenAI" : "plantilla"}
        {draft.costEstimateCop > 0 ? ` · costo est. ${draft.costEstimateCop} COP` : ""}
        {" · "}
        {draft.sku}
      </p>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Hipótesis</p>
        <p className="mt-1 text-sm leading-5 text-muted">{draft.hypothesis}</p>
      </div>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Titular</p>
        <p className="mt-1 text-sm font-semibold text-ink">{draft.headline}</p>
      </div>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Texto</p>
        <p className="mt-1 text-sm leading-5 text-ink whitespace-pre-wrap">{draft.primaryText}</p>
      </div>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Audiencia (pista)</p>
        <p className="mt-1 text-sm leading-5 text-muted">{draft.audienceHint}</p>
      </div>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Presupuesto (nota)</p>
        <p className="mt-1 text-sm leading-5 text-muted">{draft.budgetNote}</p>
      </div>
      <p className="text-sm text-muted">
        CTA: <span className="font-semibold text-ink">{draft.cta}</span>
      </p>
      <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="button"
          title="Copiarlo no publica ni compra anuncios."
          onClick={copyPack}
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          {copied === "ok" ? "Copiado" : "Copiar borrador"}
        </button>
      </nav>
      {copied === "ok" ? (
        <p role="status" className="text-xs text-accent-strong">
          Listo para pegarlo. Desde aquí no se publica ni se gasta.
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