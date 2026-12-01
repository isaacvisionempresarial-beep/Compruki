import { getCampaignDraftPreview } from "@/server/agent-campaign-draft";
import { routeTask } from "@/server/agent-central";
import { getContentDraftPreview, listContentDrafts, listDraftableProducts } from "@/server/agent-content";
import { getExplorerShortlistPreview, searchLocalCatalog } from "@/server/agent-explorer";
import { getAgentCenterView } from "@/server/agent-gateway";
import { getSaasGuidePreview } from "@/server/agent-saas-guide";
import { getAnalystReadingPreview, getAnalystToolkit } from "@/server/agent-tools";
import { requirePanelAccess } from "@/server/panel-auth";
import type { parseAgentsPageParams } from "@/app/panel/agentes/page-params";

type Parsed = ReturnType<typeof parseAgentsPageParams>;

export async function loadAgentsPageData(parsed: Parsed) {
  const cachedExplorer =
    parsed.explorado ? getExplorerShortlistPreview(parsed.q, parsed.categoria) : null;

  const [access, view, analyst, explorerFallback, products, packed, saved, central] = await Promise.all([
    requirePanelAccess(),
    getAgentCenterView(),
    getAnalystToolkit(),
    cachedExplorer ? Promise.resolve(cachedExplorer) : searchLocalCatalog(parsed.q, parsed.categoria),
    listDraftableProducts(),
    parsed.selectedSku ? getContentDraftPreview(parsed.selectedSku) : Promise.resolve(null),
    listContentDrafts(parsed.selectedSku || undefined),
    parsed.intent ? routeTask(parsed.intent) : Promise.resolve(null),
  ]);

  return {
    access,
    view,
    analyst,
    reading: parsed.showReading ? getAnalystReadingPreview(parsed.marginSku || undefined) : null,
    explorer: cachedExplorer ?? explorerFallback,
    products,
    packed,
    saved,
    central,
    campaignDraft: parsed.campaignSku ? getCampaignDraftPreview(parsed.campaignSku) : null,
    saasGuide: parsed.guia ? getSaasGuidePreview() : null,
  };
}
