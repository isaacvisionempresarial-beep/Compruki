"use client";

import { SaasGuidePanelBody } from "@/components/panel/saas-guide-panel-body";
import type { SaasGuidePanelProps } from "@/components/panel/saas-guide-panel-props";

export function SaasGuidePanel(props: SaasGuidePanelProps) {
  return (
    <section className="mt-6" aria-labelledby="saas">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">SaaS</p><h2 id="saas" className="mt-0.5 scroll-mt-24 text-base font-bold">Asistente SaaS</h2>
      <p className="mt-1 text-sm text-muted">AG-10: guía de alta según el estado local (OpenAI o plantilla). No crea tickets reales ni cambia la tienda.</p>
      <SaasGuidePanelBody {...props} />
    </section>
  );
}
