"use client";

import type { SaasGuide } from "@/server/agent-saas-guide";
import { SaasGuidePanelForm } from "@/components/panel/saas-guide-panel-form";
import { SaasGuidePanelResult } from "@/components/panel/saas-guide-panel-result";

export function SaasGuidePanel({
  guide = null,
  preserveQuery = "",
  preserveCategory = "",
  preserveContentSku = "",
  preserveCampaignSku = "",
  enabled = true,
  canTurnOn = false,
}: {
  guide?: SaasGuide | null;
  preserveQuery?: string;
  preserveCategory?: string;
  preserveContentSku?: string;
  preserveCampaignSku?: string;
  enabled?: boolean;
  canTurnOn?: boolean;
}) {
  return (
    <section className="mt-6" aria-labelledby="saas">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">SaaS</p>
      <h2 id="saas" className="mt-0.5 scroll-mt-24 text-base font-bold">
        Asistente SaaS
      </h2>
      <p className="mt-1 text-sm text-muted">
        AG-10: guía de alta según el estado local (OpenAI o plantilla). No crea tickets reales ni cambia la tienda.
      </p>
      {!enabled ? (
        <p role="status" className="mt-2 text-sm font-medium text-coral">
          {canTurnOn
            ? "AG-10 está apagado. Actívalo en Presupuesto y activación."
            : "AG-10 está apagado. Lo enciende el propietario en Presupuesto y activación."}
        </p>
      ) : null}

      <SaasGuidePanelForm
        preserveQuery={preserveQuery}
        preserveCategory={preserveCategory}
        preserveContentSku={preserveContentSku}
        preserveCampaignSku={preserveCampaignSku}
        enabled={enabled}
      />

      <SaasGuidePanelResult guide={guide} />
    </section>
  );
}