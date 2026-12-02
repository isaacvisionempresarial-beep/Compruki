import { routeTask } from "@/server/agent-central";
import { getContentDraftPreview, listContentDrafts, listDraftableProducts } from "@/server/agent-content";
import type { parseAgentsPageParams } from "@/app/panel/agentes/page-params";
export async function loadAgentsSideParts(parsed: ReturnType<typeof parseAgentsPageParams>) {
  const [products, packed, saved, central] = await Promise.all([
    listDraftableProducts(), parsed.selectedSku ? getContentDraftPreview(parsed.selectedSku) : Promise.resolve(null),
    listContentDrafts(parsed.selectedSku || undefined), parsed.intent ? routeTask(parsed.intent) : Promise.resolve(null),
  ]);
  return { products, packed, saved, central }; }
