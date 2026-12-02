import type { ContentDraft } from "@/server/agent-content-types";
export function scrubPublicDraft(value: string) { return value.replace(/\bDropi\b/gi, "").replace(/\bOpenAI\b/gi, "").replace(/[ \t]{2,}/g, " ").replace(/\s+([.,;:!?])/g, "$1").trim(); }
export function parseDraftRow(item: unknown): ContentDraft | null {
  if (!item || typeof item !== "object") return null;
  const row = item as Record<string, unknown>, channel = row.channel;
  if (channel !== "ficha" && channel !== "anuncio" && channel !== "whatsapp") return null;
  const clean = (key: string, max: number) => scrubPublicDraft(String(row[key] ?? "").trim()).slice(0, max);
  const title = clean("title", 80), body = clean("body", 600), cta = clean("cta", 40);
  return title && body && cta ? { channel, title, body, cta, source: "openai" } : null;
}
