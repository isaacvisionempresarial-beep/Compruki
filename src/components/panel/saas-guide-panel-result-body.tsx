"use client";

import type { SaasGuide } from "@/server/agent-saas-guide";
import { SaasGuidePanelResultSections } from "@/components/panel/saas-guide-panel-result-sections";

export function SaasGuidePanelResultBody({
  guide,
  copied,
  onCopySupport,
}: {
  guide: SaasGuide;
  copied: "ok" | "fail" | null;
  onCopySupport: () => void;
}) {
  return (
    <div className="elevate-1 mt-3 space-y-2 rounded-[14px] border border-line bg-card px-4 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
        Fuente: {guide.via === "openai" ? "OpenAI" : "plantilla"}
        {guide.costEstimateCop > 0 ? ` · costo est. ${guide.costEstimateCop} COP` : ""}
        {" · "}
        {guide.scoreLabel}
      </p>
      <p className="text-sm text-muted">
        {guide.progress.tenantLabel} · {guide.progress.planLabel}
      </p>
      <SaasGuidePanelResultSections guide={guide} />
      <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="button"
          title="Copiarla no abre un ticket ni cobra."
          onClick={onCopySupport}
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
        >
          {copied === "ok" ? "Nota copiada" : "Copiar nota"}
        </button>
      </nav>
      {copied === "ok" ? (
        <p role="status" className="text-xs text-accent-strong">
          Listo para pegarla. Desde aquí no se abre ticket.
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
