import type { DraftPack, ProductFacts } from "@/server/agent-content-types";
import { parseOpenAIDrafts } from "@/server/agent-content-generate-parse";
import {
  rememberContentPreview,
  templatePack,
} from "@/server/agent-content-generate-template";
import {
  CONTENT_DRAFT_SYSTEM,
  contentDraftUserPayload,
} from "@/server/agent-content-generate-run-openai-prompt";

export async function generateContentDraftsOpenAI(facts: ProductFacts): Promise<DraftPack> {
  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const completion = await chatJsonCompletion({
      system: CONTENT_DRAFT_SYSTEM,
      user: contentDraftUserPayload(facts),
      maxTokens: 1000,
    });
    if (!completion.ok) {
      const pack = templatePack(facts);
      rememberContentPreview(facts.sku, pack);
      return pack;
    }

    const parsed = parseOpenAIDrafts(completion.text, facts);
    if (!parsed) {
      const pack = templatePack(facts);
      rememberContentPreview(facts.sku, pack);
      return pack;
    }

    const pack: DraftPack = {
      facts,
      drafts: parsed,
      costEstimateCop: completion.costEstimateCop,
      via: "openai",
    };
    rememberContentPreview(facts.sku, pack);
    return pack;
  } catch {
    const pack = templatePack(facts);
    rememberContentPreview(facts.sku, pack);
    return pack;
  }
}
