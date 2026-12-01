"use client";

import { generateCampaignDraftAction } from "@/server/agent-panel-actions";
import { CampaignDraftPanelFormPreserves } from "@/components/panel/campaign-draft-panel-form-preserves";
import { CampaignDraftPanelFormProduct } from "@/components/panel/campaign-draft-panel-form-product";
import type { CampaignDraftPanelFormProps } from "@/components/panel/campaign-draft-panel-form-props";

export function CampaignDraftPanelForm({
  products,
  selectedSku,
  preserveQuery,
  preserveCategory,
  preserveContentSku,
  enabled,
}: CampaignDraftPanelFormProps) {
  return (
    <form
      action={generateCampaignDraftAction}
      className="elevate-1 mt-3 grid gap-2 rounded-[14px] border border-line bg-card px-4 py-3 sm:grid-cols-[1fr_auto]"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase sm:col-span-2">Generar</p>
      <CampaignDraftPanelFormPreserves
        preserveQuery={preserveQuery}
        preserveCategory={preserveCategory}
        preserveContentSku={preserveContentSku}
      />
      <CampaignDraftPanelFormProduct products={products} selectedSku={selectedSku} enabled={enabled} />
      <nav aria-label="Consulta" className="flex flex-wrap items-end gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
        <button
          type="submit"
          title="Generar no compra anuncios ni cobra en la tienda."
          disabled={!enabled}
          className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-on-dark hover:bg-primary-soft disabled:opacity-55"
        >
          Generar campaña
        </button>
      </nav>
    </form>
  );
}