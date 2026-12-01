import type { DraftPack } from "@/server/agent-content-types";
import { getProductFacts } from "@/server/agent-content-facts";
import { templatePack } from "@/server/agent-content-generate-template-pack";

const previewCache = new Map<string, { at: number; pack: DraftPack }>();
const PREVIEW_TTL_MS = 15 * 60_000;
const previewKey = (sku: string) => sku.trim().toUpperCase();

export function rememberContentPreview(sku: string, pack: DraftPack) { previewCache.set(previewKey(sku), { at: Date.now(), pack }); }

export async function getContentDraftPreview(sku: string): Promise<DraftPack | null> {
  const key = previewKey(sku), cached = previewCache.get(key);
  if (!key) return null;
  if (cached && Date.now() - cached.at < PREVIEW_TTL_MS) return cached.pack;
  const facts = await getProductFacts(key);
  return facts ? templatePack(facts) : null;
}
