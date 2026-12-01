import { type ContentDraft, type ProductFacts } from "@/server/agent-content-types";
import { getProductFacts } from "@/server/agent-content-facts";
import { templatePack } from "@/server/agent-content-generate-template-pack";

export { templatePack } from "@/server/agent-content-generate-template-pack";
export { getContentDraftPreview, rememberContentPreview } from "@/server/agent-content-generate-preview";

/** Borradores plantilla a partir de hechos verificables. No usa OpenAI. */
export async function buildTemplateDrafts(sku: string): Promise<{ facts: ProductFacts; drafts: ContentDraft[] } | null> {
  const facts = await getProductFacts(sku);
  if (!facts) return null;
  const pack = templatePack(facts);
  return { facts: pack.facts, drafts: pack.drafts };
}
