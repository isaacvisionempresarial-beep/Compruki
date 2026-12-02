import { rememberExplorerShortlist, type ExplorerShortlist } from "@/server/agent-explorer-types";
import { requestRankedExplorer } from "@/server/agent-explorer-openai-rank-request";

export async function rankExplorerWithOpenAI(local: ExplorerShortlist): Promise<ExplorerShortlist> {
  const ranked = await requestRankedExplorer(local).catch(() => null);
  if (ranked) return ranked;
  rememberExplorerShortlist(local);
  return local;
}
