import {
  type ContentChannel,
  type ContentDraft,
  type ProductFacts,
} from "@/server/agent-content-types";

export function scrubPublicDraft(value: string) {
  return value
    .replace(/\bDropi\b/gi, "")
    .replace(/\bOpenAI\b/gi, "")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\s+([.,;:!?])/g, "$1")
    .trim();
}

export function parseOpenAIDrafts(raw: string, facts: ProductFacts): ContentDraft[] | null {
  try {
    const data = JSON.parse(raw) as { drafts?: unknown };
    if (!Array.isArray(data.drafts)) return null;
    const byChannel = new Map<ContentChannel, ContentDraft>();
    for (const item of data.drafts) {
      if (!item || typeof item !== "object") continue;
      const row = item as Record<string, unknown>;
      const channel = row.channel;
      if (channel !== "ficha" && channel !== "anuncio" && channel !== "whatsapp") continue;
      const title = scrubPublicDraft(String(row.title ?? "").trim()).slice(0, 80);
      const body = scrubPublicDraft(String(row.body ?? "").trim()).slice(0, 600);
      const cta = scrubPublicDraft(String(row.cta ?? "").trim()).slice(0, 40);
      if (!title || !body || !cta) continue;
      byChannel.set(channel, { channel, title, body, cta, source: "openai" });
    }
    const ordered: ContentChannel[] = ["ficha", "anuncio", "whatsapp"];
    const drafts = ordered.map((channel) => byChannel.get(channel)).filter(Boolean) as ContentDraft[];
    if (drafts.length !== 3) return null;
    if (!drafts.some((draft) => draft.body.includes(facts.priceLabel) || draft.title.includes(facts.title.slice(0, 12)))) {
      return null;
    }
    return drafts;
  } catch {
    return null;
  }
}