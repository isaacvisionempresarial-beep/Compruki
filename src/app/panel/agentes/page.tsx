import { AgentsScreen } from "@/components/panel/agents-screen";
import { hasPermission } from "@/server/panel-auth";
import { parseAgentsPageParams, type AgentsPageSearchParams } from "@/app/panel/agentes/page-params";
import { agentsMetadata } from "@/app/panel/agentes/page-metadata";
import { loadAgentsPageData } from "@/app/panel/agentes/page-load";

export const metadata = agentsMetadata;

export const dynamic = "force-dynamic";

export default async function AgentsPage({ searchParams }: { searchParams: Promise<AgentsPageSearchParams> }) {
  const parsed = parseAgentsPageParams(await searchParams);
  const data = await loadAgentsPageData(parsed);

  return (
    <AgentsScreen
      view={data.view} analyst={data.analyst} analystReading={data.reading}
      marginSku={parsed.marginSku} explorer={data.explorer}
      creator={{ products: data.products, selectedSku: parsed.selectedSku, saved: data.saved,
        facts: data.packed?.facts ?? null, drafts: data.packed?.drafts ?? [] }}
      campaign={{ products: data.products, selectedSku: parsed.campaignSku, draft: data.campaignDraft }}
      saasGuide={data.saasGuide} central={{ route: data.central, defaultIntent: parsed.intent }}
      policyError={parsed.policyError} roleLabel={data.access.roleLabel}
      canApproveCatalog={hasPermission(data.access, "catalog_manage")}
    />
  );
}
