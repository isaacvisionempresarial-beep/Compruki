"use client";

import type { SaasGuide } from "@/server/agent-saas-guide";

export function SaasGuidePanelResultSections({ guide }: { guide: SaasGuide }) {
  return (
    <>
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
    </>
  );
}
