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
