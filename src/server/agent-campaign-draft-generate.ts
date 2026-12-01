import { getProductFacts } from "@/server/agent-content";
import {
  rememberCampaignDraft,
  type CampaignDraft,
} from "@/server/agent-campaign-draft-types";
import { buildCampaignDraftTemplate } from "@/server/agent-campaign-draft-template";
import { generateCampaignDraftOpenAI } from "@/server/agent-campaign-draft-generate-openai";

/**
 * AG-08 lite · borrador de campaña / hipótesis publicitaria.
 * No publica ni compra anuncios.
 */
export async function generateCampaignDraft(sku: string): Promise<CampaignDraft | null> {
  const facts = await getProductFacts(sku);
  if (!facts) return null;

  const template = buildCampaignDraftTemplate(facts);
  const { openAIKeyConfigured } = await import("@/server/openai-client");
  if (!openAIKeyConfigured()) {
    rememberCampaignDraft(template);
    return template;
  }

  return generateCampaignDraftOpenAI(facts, template);
}
