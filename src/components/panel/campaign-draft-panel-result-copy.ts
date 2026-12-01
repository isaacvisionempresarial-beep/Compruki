import type { CampaignDraft } from "@/server/agent-campaign-draft";

export function campaignDraftPackText(draft: CampaignDraft) {
  return [
    draft.headline,
    draft.primaryText,
    `CTA: ${draft.cta}`,
    "",
    `Hipótesis: ${draft.hypothesis}`,
    `Audiencia (pista): ${draft.audienceHint}`,
    draft.budgetNote,
  ].join("\n");
}
