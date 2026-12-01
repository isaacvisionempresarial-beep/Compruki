import { getProductFacts } from "@/server/agent-content";
import {
  rememberCampaignDraft,
  type CampaignDraft,
} from "@/server/agent-campaign-draft-types";
import {
  buildCampaignDraftTemplate,
  parseOpenAICampaignDraft,
} from "@/server/agent-campaign-draft-template";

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

  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const system = [
      "Eres AG-08 Especialista en Publicidad de COMPRUKI (panel dueño, Colombia).",
      "Devuelve SOLO JSON: {hypothesis,headline,primaryText,audienceHint,budgetNote,cta}.",
      "hypothesis: plan de prueba interno (≤320 chars). No inventes métricas reales.",
      "headline ≤80, primaryText ≤500, audienceHint ≤220, budgetNote ≤280, cta ≤40.",
      "Usa solo hechos del producto. Español colombiano. No menciones Dropi ni OpenAI.",
      "Deja claro que un humano confirma presupuesto; generar no compra anuncios.",
      "Pagas al recibir. Envío aparte. Nadie cobra en la tienda web.",
    ].join(" ");

    const completion = await chatJsonCompletion({
      system,
      user: JSON.stringify({
        sku: facts.sku,
        title: facts.title,
        category: facts.category,
        priceLabel: facts.priceLabel,
        published: facts.published,
        available: facts.available,
        variants: facts.variants.slice(0, 8),
        description: facts.description.slice(0, 500),
        highlights: facts.highlights.slice(0, 300),
      }),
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