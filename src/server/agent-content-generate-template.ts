import {
  type ContentDraft,
  type DraftPack,
  type ProductFacts,
} from "@/server/agent-content-types";
import { getProductFacts } from "@/server/agent-content-facts";
import { templatePack } from "@/server/agent-content-generate-template-pack";

export { templatePack } from "@/server/agent-content-generate-template-pack";

const previewCache = new Map<string, { at: number; pack: DraftPack }>();
const PREVIEW_TTL_MS = 15 * 60_000;

/** Borradores plantilla a partir de hechos verificables. No usa OpenAI. */
export async function buildTemplateDrafts(sku: string): Promise<{ facts: ProductFacts; drafts: ContentDraft[] } | null> {
  const facts = await getProductFacts(sku);
  if (!facts) return null;
  const pack = templatePack(facts);
  return { facts: pack.facts, drafts: pack.drafts };
}

function previewKey(sku: string) {
  return sku.trim().toUpperCase();
}

export function rememberContentPreview(sku: string, pack: DraftPack) {
  previewCache.set(previewKey(sku), { at: Date.now(), pack });
}

export async function getContentDraftPreview(sku: string): Promise<DraftPack | null> {
  const key = previewKey(sku);
  if (!key) return null;
  const cached = previewCache.get(key);
  if (cached && Date.now() - cached.at < PREVIEW_TTL_MS) return cached.pack;

  const facts = await getProductFacts(key);
  if (!facts) return null;
  return templatePack(facts);
}
