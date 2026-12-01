import { AgentsScreen } from "@/components/panel/agents-screen";
import { parseAgentsPageParams, type AgentsPageSearchParams } from "@/app/panel/agentes/page-params";
import { agentsMetadata } from "@/app/panel/agentes/page-metadata";
import { loadAgentsPageData } from "@/app/panel/agentes/page-load";
import { buildAgentsScreenProps } from "@/app/panel/agentes/page-screen-props";

export const metadata = agentsMetadata;

export const dynamic = "force-dynamic";

export default async function AgentsPage({ searchParams }: { searchParams: Promise<AgentsPageSearchParams> }) {
  const parsed = parseAgentsPageParams(await searchParams);
  const data = await loadAgentsPageData(parsed);

  return <AgentsScreen {...buildAgentsScreenProps(parsed, data)} />;
}
