export type CampaignDraftSource = "plantilla" | "openai";

export type CampaignDraft = {
  sku: string;
  productTitle: string;
  hypothesis: string;
  headline: string;
  primaryText: string;
  audienceHint: string;
  budgetNote: string;
  cta: string;
  via: CampaignDraftSource;
  costEstimateCop: number;
};

const draftCache = new Map<string, CampaignDraft>();

export function rememberCampaignDraft(draft: CampaignDraft) {
  draftCache.set(draft.sku.toUpperCase(), draft);
}

export function getCampaignDraftPreview(sku: string): CampaignDraft | null {
  return draftCache.get(sku.trim().toUpperCase()) ?? null;
}

/** Solo tests. */
export function clearCampaignDraftCache() {
  draftCache.clear();
}