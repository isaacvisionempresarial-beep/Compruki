"use client";

import type { CampaignDraft } from "@/server/agent-campaign-draft";
import { CampaignDraftPanelEmpty } from "@/components/panel/campaign-draft-panel-empty";
import { CampaignDraftPanelForm } from "@/components/panel/campaign-draft-panel-form";
import { CampaignDraftPanelResult } from "@/components/panel/campaign-draft-panel-result";

export function CampaignDraftPanel({
  products,
  selectedSku,
  draft = null,
  preserveQuery = "",
  preserveCategory = "",
  preserveContentSku = "",
  enabled = true,
  canTurnOn = false,
}: {
  products: Array<{ sku: string; title: string }>;
  selectedSku: string;
  draft?: CampaignDraft | null;
  preserveQuery?: string;
  preserveCategory?: string;
  preserveContentSku?: string;
  enabled?: boolean;
  canTurnOn?: boolean;
}) {
  return (
    <section className="mt-6" aria-labelledby="publicidad">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Publicidad</p>
      <h2 id="publicidad" className="mt-0.5 scroll-mt-24 text-base font-bold">
        Especialista en publicidad
      </h2>
      <p className="mt-1 text-sm text-muted">
        AG-08: hipótesis y copy de prueba (OpenAI o plantilla) con hechos del catálogo. Generar no compra
        anuncios, no publica ni reserva presupuesto.
      </p>
      {!enabled ? (
        <p role="status" className="mt-2 text-sm font-medium text-coral">
          {canTurnOn
            ? "AG-08 está apagado. Actívalo en Presupuesto y activación."
            : "AG-08 está apagado. Lo enciende el propietario en Presupuesto y activación."}
        </p>
      ) : null}

      <CampaignDraftPanelForm
        products={products}
        selectedSku={selectedSku}
        preserveQuery={preserveQuery}
        preserveCategory={preserveCategory}
        preserveContentSku={preserveContentSku}
        enabled={enabled}
      />

      {draft ? (
        <CampaignDraftPanelResult draft={draft} />
      ) : (
        <CampaignDraftPanelEmpty selectedSku={selectedSku} />
      )}
    </section>
  );
}