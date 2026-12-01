import type { Metadata } from "next";
import { AgentsScreen } from "@/components/panel/agents-screen";
import { hasPermission } from "@/server/panel-auth";
import {
  parseAgentsPageParams,
  type AgentsPageSearchParams,
} from "@/app/panel/agentes/page-params";
import { loadAgentsPageData } from "@/app/panel/agentes/page-load";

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
  const data = await loadAgentsPageData(parsed);

  return (
    <AgentsScreen
      view={data.view}
      analyst={data.analyst}
      analystReading={data.reading}
      marginSku={parsed.marginSku}
      explorer={data.explorer}
      creator={{
        products: data.products,
        selectedSku: parsed.selectedSku,
        facts: data.packed?.facts ?? null,
        drafts: data.packed?.drafts ?? [],
        saved: data.saved,
      }}
      campaign={{
        products: data.products,
        selectedSku: parsed.campaignSku,
        draft: data.campaignDraft,
      }}
      saasGuide={data.saasGuide}
      central={{ route: data.central, defaultIntent: parsed.intent }}
      policyError={parsed.policyError}
      canApproveCatalog={hasPermission(data.access, "catalog_manage")}
      roleLabel={data.access.roleLabel}
    />
  );
}
