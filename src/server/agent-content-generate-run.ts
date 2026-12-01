import type { DraftPack } from "@/server/agent-content-types";
import { getProductFacts } from "@/server/agent-content-facts";
import {
  rememberContentPreview,
  templatePack,
} from "@/server/agent-content-generate-template";
import { generateContentDraftsOpenAI } from "@/server/agent-content-generate-run-openai";

/** AG-03 · genera con OpenAI si responde; si no, plantilla. Solo hechos de catálogo. */
export async function generateContentDrafts(sku: string): Promise<DraftPack | null> {
  const facts = await getProductFacts(sku);
  if (!facts) return null;

  const { openAIKeyConfigured } = await import("@/server/openai-client");
  if (!openAIKeyConfigured()) {
    const pack = templatePack(facts);
    rememberContentPreview(facts.sku, pack);
    return pack;
  }

  return generateContentDraftsOpenAI(facts);
}
