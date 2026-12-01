import {
  type CentralRouteResult,
  type RoutePlan,
  type RoutedAgent,
} from "@/server/agent-central-types";
import {
  appendPendingHumansSummary,
  enrichCatalogAgents,
  enrichPanelRoutes,
  enrichProductQuestions,
} from "@/server/agent-central-route-task-enrich";
import { listPendingApprovals } from "@/server/agent-central-pending";
import { initCentralRouteSummary } from "@/server/agent-central-route-task-run-agents-build-summary";

export async function assembleCentralRouteResult(
  intent: string,
  plan: RoutePlan,
  uniqueAgents: RoutedAgent[],
): Promise<CentralRouteResult> {
  const { summary, suggestedLinks } = initCentralRouteSummary(plan, uniqueAgents);
  const { explorerCount, marginNote, draftChannels } = await enrichCatalogAgents(
    intent,
    plan.sku,
    uniqueAgents,
    summary,
    suggestedLinks,
  );

  enrichPanelRoutes(plan, plan.sku, plan.orderNumber, summary, suggestedLinks);
  await enrichProductQuestions(plan.sku, plan.wantsQuestions, summary, suggestedLinks);
  await appendPendingHumansSummary(summary);

  return {
    intent: intent || "(resumen general)",
    openaiUsed: plan.via === "openai",
    via: plan.via,
    costEstimateCop: plan.costEstimateCop,
    agents: uniqueAgents,
    summary,
    pending: await listPendingApprovals(),
    explorerCount,
    marginNote,
    draftChannels,
    suggestedLinks,
  };
}
