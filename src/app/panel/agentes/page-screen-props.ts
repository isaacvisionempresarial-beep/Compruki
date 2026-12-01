import { hasPermission } from "@/server/panel-auth";
import type { parseAgentsPageParams } from "@/app/panel/agentes/page-params";
import type { loadAgentsPageData } from "@/app/panel/agentes/page-load";

export function buildAgentsScreenProps(
  parsed: ReturnType<typeof parseAgentsPageParams>, data: Awaited<ReturnType<typeof loadAgentsPageData>>,
) {
  return {
    view: data.view, analyst: data.analyst, analystReading: data.reading,
    marginSku: parsed.marginSku, explorer: data.explorer,
    creator: { products: data.products, selectedSku: parsed.selectedSku, saved: data.saved,
      facts: data.packed?.facts ?? null, drafts: data.packed?.drafts ?? [] },
    campaign: { products: data.products, selectedSku: parsed.campaignSku, draft: data.campaignDraft },
    saasGuide: data.saasGuide, central: { route: data.central, defaultIntent: parsed.intent },
    policyError: parsed.policyError, roleLabel: data.access.roleLabel,
    canApproveCatalog: hasPermission(data.access, "catalog_manage"),
  };
}
