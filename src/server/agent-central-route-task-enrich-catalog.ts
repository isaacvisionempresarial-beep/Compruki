import type { RoutedAgent } from "@/server/agent-central-types";
import type { SuggestedLink } from "@/server/agent-central-route-task-enrich-types";
import { enrichCatalogAnalyst } from "@/server/agent-central-route-task-enrich-catalog-analyst";
import { enrichCatalogCreator } from "@/server/agent-central-route-task-enrich-catalog-creator";
import { enrichCatalogExplorer } from "@/server/agent-central-route-task-enrich-catalog-explorer";

export async function enrichCatalogAgents(
  intent: string,
  sku: string,
  uniqueAgents: RoutedAgent[],
  summary: string[],
  suggestedLinks: SuggestedLink[],
): Promise<{ explorerCount: number; marginNote: string | null; draftChannels: string[] }> {
  const explorerCount = await enrichCatalogExplorer(intent, sku, uniqueAgents, summary, suggestedLinks);
  const marginNote = await enrichCatalogAnalyst(sku, uniqueAgents, summary);
  const draftChannels = await enrichCatalogCreator(intent, sku, uniqueAgents, summary, suggestedLinks);
  return { explorerCount, marginNote, draftChannels };
}
