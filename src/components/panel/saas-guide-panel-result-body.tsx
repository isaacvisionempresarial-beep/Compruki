"use client";

import type { SaasGuide } from "@/server/agent-saas-guide";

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
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Límites del plan</p>
        <ul className="mt-1 space-y-1 text-sm text-muted">
          {guide.progress.planLimits.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pasos</p>
        <ul className="mt-1 space-y-1.5 text-sm text-muted">
          {guide.steps.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Siguiente foco</p>
        <p className="mt-1 text-sm font-semibold text-ink">{guide.nextFocus}</p>
      </div>
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Nota de soporte (borrador)</p>
        <p className="mt-1 text-sm leading-5 text-ink whitespace-pre-wrap">{guide.supportNote}</p>
      </div>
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
