import type { ProductFacts } from "@/server/agent-content-types";

export const CAMPAIGN_DRAFT_SYSTEM = [
  "Eres AG-08 Especialista en Publicidad de COMPRUKI (panel dueño, Colombia).",
  "Devuelve SOLO JSON: {hypothesis,headline,primaryText,audienceHint,budgetNote,cta}.",
  "hypothesis: plan de prueba interno (≤320 chars). No inventes métricas reales.",
  "headline ≤80, primaryText ≤500, audienceHint ≤220, budgetNote ≤280, cta ≤40.",
  "Usa solo hechos del producto. Español colombiano. No menciones Dropi ni OpenAI.",
  "Deja claro que un humano confirma presupuesto; generar no compra anuncios.",
  "Pagas al recibir. Envío aparte. Nadie cobra en la tienda web.",
].join(" ");

export function campaignDraftUserPayload(facts: ProductFacts) {
  return {
    sku: facts.sku,
    title: facts.title,
    category: facts.category,
    priceLabel: facts.priceLabel,
    published: facts.published,
    available: facts.available,
    variants: facts.variants.slice(0, 8),
    description: facts.description.slice(0, 500),
    highlights: facts.highlights.slice(0, 300),
  };
}
