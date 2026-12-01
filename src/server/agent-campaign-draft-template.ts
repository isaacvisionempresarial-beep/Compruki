import type { ProductFacts } from "@/server/agent-content";
import type { CampaignDraft } from "@/server/agent-campaign-draft-types";

function scrub(text: string) {
  return text
    .replace(/\bDropi\b/gi, "")
    .replace(/\bOpenAI\b/gi, "")
    .replace(/\bMeta Ads?\b/gi, "anuncios")
    .replace(/\s+/g, " ")
    .trim();
}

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

/** Interpreta JSON de borrador AG-08. */
export function parseOpenAICampaignDraft(
  raw: string,
  facts: ProductFacts,
): Omit<CampaignDraft, "sku" | "productTitle" | "via" | "costEstimateCop"> | null {
  try {
    const data = JSON.parse(raw) as Record<string, unknown>;
    const hypothesis = scrub(String(data.hypothesis ?? "")).slice(0, 320);
    const headline = scrub(String(data.headline ?? "")).slice(0, 80);
    const primaryText = scrub(String(data.primaryText ?? "")).slice(0, 500);
    const audienceHint = scrub(String(data.audienceHint ?? "")).slice(0, 220);
    const budgetNote = scrub(String(data.budgetNote ?? "")).slice(0, 280);
    const cta = scrub(String(data.cta ?? "")).slice(0, 40);
    if (hypothesis.length < 20 || headline.length < 4 || primaryText.length < 20) return null;
    return {
      hypothesis,
      headline,
      primaryText,
      audienceHint:
        audienceHint.length >= 12
          ? audienceHint
          : `Interés aproximado: ${facts.category || "catálogo"} · Colombia. No es audiencia de red.`,
      budgetNote:
        budgetNote.length >= 12
          ? budgetNote
          : "Tope sugerido de prueba: confirma tú el máximo antes de gastar. Generar no compra anuncios.",
      cta: cta || "Ver producto",
    };
  } catch {
    return null;
  }
}