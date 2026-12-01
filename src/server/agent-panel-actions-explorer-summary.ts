import type { ExplorerShortlist } from "@/server/agent-explorer";
import { agentPanelCountWord } from "@/server/agent-panel-actions-shared";

export function explorerRunSummary(shortlist: ExplorerShortlist, q: string, categoria: string) {
  const via = shortlist.via === "openai" ? "openai" : "local";
  const filters = [q ? `«${q}»` : null, categoria ? `categoría ${categoria}` : null].filter(Boolean).join(", ");
  return [
    `Explorador ${via}`, filters || "sin filtros",
    `${agentPanelCountWord(shortlist.results.length, "producto", "productos")} en shortlist`,
    "no cambia el catálogo", ...shortlist.bullets.slice(0, 2),
  ].join(" · ");
}
