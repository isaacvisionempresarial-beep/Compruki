import type { Metadata } from "next";
import { AgentsScreen } from "@/components/panel/agents-screen";
import { getCampaignDraftPreview } from "@/server/agent-campaign-draft";
import { routeTask } from "@/server/agent-central";
import { getContentDraftPreview, listContentDrafts, listDraftableProducts } from "@/server/agent-content";
import { getExplorerShortlistPreview, searchLocalCatalog } from "@/server/agent-explorer";
import { getAgentCenterView } from "@/server/agent-gateway";
import { getSaasGuidePreview } from "@/server/agent-saas-guide";
import { getAnalystReadingPreview, getAnalystToolkit } from "@/server/agent-tools";
import { hasPermission, requirePanelAccess } from "@/server/panel-auth";
import {
  parseAgentsPageParams,
  type AgentsPageSearchParams,
} from "@/app/panel/agentes/page-params";

export const metadata: Metadata = {
  title: "Centro de agentes",
  description:
    "Centro P0-IA. OpenAI cuando responde; si no, reglas o plantilla local. Dropi no está conectado.",
};

export const dynamic = "force-dynamic";

export default async function AgentsPage({
  searchParams,
}: {
  searchParams: Promise<AgentsPageSearchParams>;
}) {
  const params = await searchParams;
  const parsed = parseAgentsPageParams(params);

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

  const reading = parsed.showReading ? getAnalystReadingPreview(parsed.marginSku || undefined) : null;
  const explorer = cachedExplorer ?? explorerFallback;
  const campaignDraft = parsed.campaignSku ? getCampaignDraftPreview(parsed.campaignSku) : null;
  const saasGuide = parsed.guia ? getSaasGuidePreview() : null;

  return (
    <AgentsScreen
      view={view}
      analyst={analyst}
      analystReading={reading}
      marginSku={parsed.marginSku}
      explorer={explorer}
      creator={{
        products,
        selectedSku: parsed.selectedSku,
        facts: packed?.facts ?? null,
        drafts: packed?.drafts ?? [],
        saved,
      }}
      campaign={{
        products,
        selectedSku: parsed.campaignSku,
        draft: campaignDraft,
      }}
      saasGuide={saasGuide}
      central={{ route: central, defaultIntent: parsed.intent }}
      policyError={parsed.policyError}
      canApproveCatalog={hasPermission(access, "catalog_manage")}
      roleLabel={access.roleLabel}
    />
  );
}
