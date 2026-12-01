import type { ProductFacts } from "@/server/agent-content";
import type { CampaignDraft } from "@/server/agent-campaign-draft-types";

function scrub(text: string) {
  return text.replace(/\bDropi\b/gi, "").replace(/\bOpenAI\b/gi, "").replace(/\bMeta Ads?\b/gi, "anuncios").replace(/\s+/g, " ").trim();
}

/** Interpreta JSON de borrador AG-08. */
export function parseOpenAICampaignDraft(raw: string, facts: ProductFacts): Omit<CampaignDraft, "sku" | "productTitle" | "via" | "costEstimateCop"> | null {
  try {
    const data = JSON.parse(raw) as Record<string, unknown>;
    const field = (key: string, max: number) => scrub(String(data[key] ?? "")).slice(0, max);
    const hypothesis = field("hypothesis", 320);
    const headline = field("headline", 80);
    const primaryText = field("primaryText", 500);
    const audienceHint = field("audienceHint", 220);
    const budgetNote = field("budgetNote", 280);
    const cta = field("cta", 40);
    if (hypothesis.length < 20 || headline.length < 4 || primaryText.length < 20) return null;
    return {
      hypothesis, headline, primaryText,
      audienceHint: audienceHint.length >= 12 ? audienceHint
        : `Interés aproximado: ${facts.category || "catálogo"} · Colombia. No es audiencia de red.`,
      budgetNote: budgetNote.length >= 12 ? budgetNote
        : "Tope sugerido de prueba: confirma tú el máximo antes de gastar. Generar no compra anuncios.",
      cta: cta || "Ver producto",
    };
  } catch {
    return null;
  }
}
