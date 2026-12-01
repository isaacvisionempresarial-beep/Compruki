import { searchLocalCatalog } from "@/server/agent-explorer-local";
import type { ExplorerShortlist } from "@/server/agent-explorer-types";
import { rememberExplorerShortlist } from "@/server/agent-explorer-types";
import { rankExplorerWithOpenAI } from "@/server/agent-explorer-openai-rank";

export { parseOpenAIExplorerPlan } from "@/server/agent-explorer-openai-parse";

/**
 * AG-02 · busca local y, si OpenAI responde, reordena y resume.
 * No importa productos ni escribe el catálogo.
 */
export async function exploreCatalog(query = "", category = ""): Promise<ExplorerShortlist> {
  const local = await searchLocalCatalog(query, category);
  const { openAIKeyConfigured } = await import("@/server/openai-client");
  if (!openAIKeyConfigured() || local.results.length === 0) {
    rememberExplorerShortlist(local);
    return local;
  }

  return rankExplorerWithOpenAI(local);
}
