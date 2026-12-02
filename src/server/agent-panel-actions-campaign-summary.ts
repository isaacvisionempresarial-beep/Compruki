import type { CampaignDraft } from "@/server/agent-campaign-draft-types";

export function campaignRunSummary(draft: CampaignDraft | null, campanaSku: string) {
  return draft
    ? `Publicidad ${draft.via === "openai" ? "openai" : "plantilla"} · ${draft.sku} · ${draft.headline.slice(0, 80)} · no compró anuncios ni publicó`
    : `Publicidad · SKU ${campanaSku} no encontrado en catálogo local`;
}
