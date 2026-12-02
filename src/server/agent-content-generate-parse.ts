import { type ContentChannel, type ContentDraft, type ProductFacts } from "@/server/agent-content-types";
import { parseDraftRow, scrubPublicDraft } from "@/server/agent-content-generate-parse-row";
export { scrubPublicDraft };
export function parseOpenAIDrafts(raw: string, facts: ProductFacts): ContentDraft[] | null {
  try {
    const data = JSON.parse(raw) as { drafts?: unknown }; if (!Array.isArray(data.drafts)) return null;
    const byChannel = new Map<ContentChannel, ContentDraft>();
    for (const item of data.drafts) { const draft = parseDraftRow(item); if (draft) byChannel.set(draft.channel, draft); }
    const drafts = (["ficha", "anuncio", "whatsapp"] as ContentChannel[]).map((channel) => byChannel.get(channel)).filter(Boolean) as ContentDraft[];
    if (drafts.length !== 3 || !drafts.some((draft) => draft.body.includes(facts.priceLabel) || draft.title.includes(facts.title.slice(0, 12)))) return null;
    return drafts;
  } catch { return null; }
}
