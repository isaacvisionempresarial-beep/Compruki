import type { ProductFacts } from "@/server/agent-content";
import type { CampaignDraft } from "@/server/agent-campaign-draft-types";

const scrub = (text: string) => text.replace(/\bDropi\b/gi, "").replace(/\bOpenAI\b/gi, "").replace(/\bMeta Ads?\b/gi, "anuncios").replace(/\s+/g, " ").trim();

/** Interpreta JSON de borrador AG-08. */
export function parseOpenAICampaignDraft(raw: string, facts: ProductFacts): Omit<CampaignDraft, "sku" | "productTitle" | "via" | "costEstimateCop"> | null {
  try {
    const data = JSON.parse(raw) as Record<string, unknown>, field = (key: string, max: number) => scrub(String(data[key] ?? "")).slice(0, max);
    const [hypothesis, headline, primaryText] = [field("hypothesis", 320), field("headline", 80), field("primaryText", 500)];
    const [audienceHint, budgetNote, cta] = [field("audienceHint", 220), field("budgetNote", 280), field("cta", 40)];
    if (hypothesis.length < 20 || headline.length < 4 || primaryText.length < 20) return null;
    return {
      hypothesis, headline, primaryText, cta: cta || "Ver producto",
      audienceHint: audienceHint.length >= 12 ? audienceHint : `Interés aproximado: ${facts.category || "catálogo"} · Colombia. No es audiencia de red.`,
      budgetNote: budgetNote.length >= 12 ? budgetNote : "Tope sugerido de prueba: confirma tú el máximo antes de gastar. Generar no compra anuncios.",
    };
  } catch { return null; }
}
