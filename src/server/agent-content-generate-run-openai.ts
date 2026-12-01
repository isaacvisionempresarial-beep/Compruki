import type { DraftPack, ProductFacts } from "@/server/agent-content-types";
import { parseOpenAIDrafts } from "@/server/agent-content-generate-parse";
import { rememberContentPreview, templatePack } from "@/server/agent-content-generate-template";
import { CONTENT_DRAFT_SYSTEM, contentDraftUserPayload } from "@/server/agent-content-generate-run-openai-prompt";

export async function generateContentDraftsOpenAI(facts: ProductFacts): Promise<DraftPack> {
  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const completion = await chatJsonCompletion({
      system: CONTENT_DRAFT_SYSTEM, user: contentDraftUserPayload(facts), maxTokens: 1000,
    });
    const parsed = completion.ok ? parseOpenAIDrafts(completion.text, facts) : null;
    const pack: DraftPack = completion.ok && parsed
      ? { facts, drafts: parsed, costEstimateCop: completion.costEstimateCop, via: "openai" }
      : templatePack(facts);
    rememberContentPreview(facts.sku, pack);
    return pack;
  } catch {
    const pack = templatePack(facts);
    rememberContentPreview(facts.sku, pack);
    return pack;
  }
}
