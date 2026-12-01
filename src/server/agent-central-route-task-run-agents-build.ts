import {
  AGENT_LABEL,
  type CentralRouteResult,
  type RoutePlan,
  type RoutedAgent,
} from "@/server/agent-central-types";
import {
  appendPendingHumansSummary,
  enrichCatalogAgents,
  enrichPanelRoutes,
  enrichProductQuestions,
  type SuggestedLink,
} from "@/server/agent-central-route-task-enrich";
import { listPendingApprovals } from "@/server/agent-central-pending";

export async function assembleCentralRouteResult(
  intent: string,
  plan: RoutePlan,
  uniqueAgents: RoutedAgent[],
): Promise<CentralRouteResult> {
  const summary: string[] = [
    plan.via === "openai"
      ? "OpenAI interpretó la intención; datos y tools son locales (sin Dropi en vivo)."
      : "Recorrido con reglas y datos locales (OpenAI no respondió o no hay clave).",
    `Agentes señalados: ${uniqueAgents.map((id) => AGENT_LABEL[id]).join(", ")}.`,
  ];
  if (plan.focus) summary.push(`Lectura Central: ${plan.focus}`);

  const suggestedLinks: SuggestedLink[] = [{ label: "Centro de agentes", href: "/panel/agentes" }];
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
