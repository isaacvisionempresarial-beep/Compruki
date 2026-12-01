import { getCampaignDraftPreview } from "@/server/agent-campaign-draft";
import { getSaasGuidePreview } from "@/server/agent-saas-guide";
import { getAnalystReadingPreview } from "@/server/agent-tools";
import { loadAgentsPageParts } from "@/app/panel/agentes/page-load-parts";
import type { parseAgentsPageParams } from "@/app/panel/agentes/page-params";

export async function loadAgentsPageData(parsed: ReturnType<typeof parseAgentsPageParams>) {
  const parts = await loadAgentsPageParts(parsed);
  return {
    ...parts,
    reading: parsed.showReading ? getAnalystReadingPreview(parsed.marginSku || undefined) : null,
    campaignDraft: parsed.campaignSku ? getCampaignDraftPreview(parsed.campaignSku) : null, saasGuide: parsed.guia ? getSaasGuidePreview() : null,
  };
}
