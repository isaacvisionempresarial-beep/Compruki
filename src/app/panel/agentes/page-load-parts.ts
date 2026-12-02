import { getExplorerShortlistPreview, searchLocalCatalog } from "@/server/agent-explorer";
import { getAgentCenterView } from "@/server/agent-gateway";
import { getAnalystToolkit } from "@/server/agent-tools";
import { requirePanelAccess } from "@/server/panel-auth";
import { loadAgentsSideParts } from "@/app/panel/agentes/page-load-side";
import type { parseAgentsPageParams } from "@/app/panel/agentes/page-params";
export async function loadAgentsPageParts(parsed: ReturnType<typeof parseAgentsPageParams>) {
  const cachedExplorer = parsed.explorado ? getExplorerShortlistPreview(parsed.q, parsed.categoria) : null;
  const [access, view, analyst, explorerFallback, side] = await Promise.all([
    requirePanelAccess(), getAgentCenterView(), getAnalystToolkit(), cachedExplorer ? Promise.resolve(cachedExplorer) : searchLocalCatalog(parsed.q, parsed.categoria), loadAgentsSideParts(parsed),
  ]);
  return { access, view, analyst, ...side, explorer: cachedExplorer ?? explorerFallback };
}
