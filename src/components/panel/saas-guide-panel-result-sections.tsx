"use client";

import type { ReactNode } from "react";
import type { SaasGuide } from "@/server/agent-saas-guide";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return <div><p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{title}</p>{children}</div>;
}

export function SaasGuidePanelResultSections({ guide }: { guide: SaasGuide }) {
  return (
    <>
      <Block title="Límites del plan"><ul className="mt-1 space-y-1 text-sm text-muted">{guide.progress.planLimits.map((line) => <li key={line}>{line}</li>)}</ul></Block>
      <Block title="Pasos"><ul className="mt-1 space-y-1.5 text-sm text-muted">{guide.steps.map((line) => <li key={line}>{line}</li>)}</ul></Block>
      <Block title="Siguiente foco"><p className="mt-1 text-sm font-semibold text-ink">{guide.nextFocus}</p></Block>
      <Block title="Nota de soporte (borrador)"><p className="mt-1 text-sm leading-5 text-ink whitespace-pre-wrap">{guide.supportNote}</p></Block>
    </>
  );
}
