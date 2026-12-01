import type { ProductFacts } from "@/server/agent-content-types";
import {
  rememberCampaignDraft,
  type CampaignDraft,
} from "@/server/agent-campaign-draft-types";
import { parseOpenAICampaignDraft } from "@/server/agent-campaign-draft-template";
import {
  CAMPAIGN_DRAFT_SYSTEM,
  campaignDraftUserPayload,
} from "@/server/agent-campaign-draft-generate-openai-prompt";

export async function generateCampaignDraftOpenAI(
  facts: ProductFacts,
  template: CampaignDraft,
): Promise<CampaignDraft> {
  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const completion = await chatJsonCompletion({
      system: CAMPAIGN_DRAFT_SYSTEM,
      user: JSON.stringify(campaignDraftUserPayload(facts)),
      maxTokens: 700,
    });

    if (!completion.ok) {
      rememberCampaignDraft(template);
      return template;
    }

    const parsed = parseOpenAICampaignDraft(completion.text, facts);
    if (!parsed) {
      rememberCampaignDraft(template);
      return template;
    }

    const draft: CampaignDraft = {
      sku: facts.sku,
      productTitle: facts.title,
      ...parsed,
      via: "openai",
      costEstimateCop: completion.costEstimateCop,
    };
    rememberCampaignDraft(draft);
    return draft;
  } catch {
    rememberCampaignDraft(template);
    return template;
  }
}
