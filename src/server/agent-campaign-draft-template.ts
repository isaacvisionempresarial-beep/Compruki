import type { ProductFacts } from "@/server/agent-content";
import type { CampaignDraft } from "@/server/agent-campaign-draft-types";
import { campaignCopy } from "@/server/agent-campaign-draft-template-copy";
import { campaignHighlight } from "@/server/agent-campaign-draft-template-highlight";
export { parseOpenAICampaignDraft } from "@/server/agent-campaign-draft-template-parse";
/** Plantilla local: hipótesis y copy sin comprar anuncios. */
export function buildCampaignDraftTemplate(facts: ProductFacts): CampaignDraft {
  return { sku: facts.sku, productTitle: facts.title, ...campaignCopy(facts, campaignHighlight(facts)), cta: "Ver producto", via: "plantilla", costEstimateCop: 0 };
}
