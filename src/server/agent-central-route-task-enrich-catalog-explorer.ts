import { searchLocalCatalog } from "@/server/agent-explorer";
import type { RoutedAgent } from "@/server/agent-central-types";
import { piece } from "@/server/agent-central-route-task-piece";
import type { SuggestedLink } from "@/server/agent-central-route-task-enrich-types";

export async function enrichCatalogExplorer(intent: string, sku: string, uniqueAgents: RoutedAgent[], summary: string[], suggestedLinks: SuggestedLink[]): Promise<number> {
  if (!uniqueAgents.includes("AG-02")) return 0;
  const explorer = await searchLocalCatalog(sku || intent, ""), explorerCount = explorer.results.length;
  summary.push(explorerCount === 0
    ? "Explorador: sin coincidencias en el catálogo local."
    : `Explorador: ${piece(explorerCount, "producto", "productos")} en shortlist local (no es Dropi en vivo, no cambia el catálogo).`);
  const params = new URLSearchParams();
  if (sku || intent) params.set("q", sku || intent);
  suggestedLinks.push({ label: "Ver shortlist", href: `/panel/agentes?${params.toString()}` });
  return explorerCount;
}
