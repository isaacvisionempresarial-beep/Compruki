import { rememberExplorerShortlist, type ExplorerShortlist } from "@/server/agent-explorer-types";
import { parseOpenAIExplorerPlan } from "@/server/agent-explorer-openai-parse";
import { buildRankedExplorerShortlist } from "@/server/agent-explorer-openai-rank-build";
import { EXPLORER_RANK_SYSTEM } from "@/server/agent-explorer-openai-rank-system";

export async function rankExplorerWithOpenAI(local: ExplorerShortlist): Promise<ExplorerShortlist> {
  const keepLocal = () => {
    rememberExplorerShortlist(local);
    return local;
  };
  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const payload = local.results.slice(0, 24).map((row) => ({
      sku: row.sku, title: row.title, category: row.category, price: row.price, margin: row.margin,
      published: row.published, available: row.available, variants: row.variants.slice(0, 6),
    }));
    const completion = await chatJsonCompletion({
      system: EXPLORER_RANK_SYSTEM,
      user: JSON.stringify({ query: local.query || null, category: local.category || null, products: payload }),
      maxTokens: 450,
    });
    if (!completion.ok) return keepLocal();
    const parsed = parseOpenAIExplorerPlan(completion.text, local.results);
    if (!parsed) return keepLocal();
    return buildRankedExplorerShortlist(local, parsed, completion.costEstimateCop);
  } catch {
    return keepLocal();
  }
}
