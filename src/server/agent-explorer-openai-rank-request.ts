import type { ExplorerShortlist } from "@/server/agent-explorer-types";
import { parseOpenAIExplorerPlan } from "@/server/agent-explorer-openai-parse";
import { buildRankedExplorerShortlist } from "@/server/agent-explorer-openai-rank-build";
import { EXPLORER_RANK_SYSTEM } from "@/server/agent-explorer-openai-rank-system";

/** Pide el ranking a OpenAI; null si no hay respuesta usable. */
export async function requestRankedExplorer(local: ExplorerShortlist): Promise<ExplorerShortlist | null> {
  const { chatJsonCompletion } = await import("@/server/openai-client");
  const products = local.results.slice(0, 24).map(({ sku, title, category, price, margin, published, available, variants }) => ({ sku, title, category, price, margin, published, available, variants: variants.slice(0, 6) }));
  const user = JSON.stringify({ query: local.query || null, category: local.category || null, products });
  const completion = await chatJsonCompletion({ system: EXPLORER_RANK_SYSTEM, user, maxTokens: 450 });
  if (!completion.ok) return null;
  const parsed = parseOpenAIExplorerPlan(completion.text, local.results);
  return parsed ? buildRankedExplorerShortlist(local, parsed, completion.costEstimateCop) : null;
}
