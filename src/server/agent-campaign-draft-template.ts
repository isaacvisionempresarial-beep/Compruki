import type { ProductFacts } from "@/server/agent-content";
import type { CampaignDraft } from "@/server/agent-campaign-draft-types";

export { parseOpenAICampaignDraft } from "@/server/agent-campaign-draft-template-parse";

/** Plantilla local: hipótesis y copy sin comprar anuncios. */
export function buildCampaignDraftTemplate(facts: ProductFacts): CampaignDraft {
  const highlight =
    facts.highlights.split(/\n/).map((line) => line.trim()).find(Boolean) ||
    facts.description.split(/\n/).map((line) => line.trim()).find(Boolean) ||
    `${facts.title} en ${facts.category || "catálogo"}.`;

  return {
    sku: facts.sku,
    productTitle: facts.title,
    hypothesis: `Probar un anuncio corto de ${facts.title} (${facts.sku}) a gente que busca ${facts.category || "ese tipo de producto"} en Colombia. Medir clics a la ficha; no gastar hasta que tú confirmes tope.`,
    headline: `${facts.title} · ${facts.priceLabel}`,
    primaryText: [
      highlight.slice(0, 220),
      `Precio de ficha ${facts.priceLabel}. Pagas al recibir. El envío se acuerda aparte.`,
      "Nadie cobra en la tienda web.",
    ].join(" "),
    audienceHint: `Interés aproximado: ${facts.category || "catálogo general"} · Colombia. No es audiencia real de una red; es una pista para que la armes tú.`,
    budgetNote:
      "Tope sugerido de prueba: 50.000 COP. Es solo una nota interna. Generar este borrador no compra anuncios ni reserva presupuesto.",
    cta: "Ver producto",
    via: "plantilla",
    costEstimateCop: 0,
  };
}
