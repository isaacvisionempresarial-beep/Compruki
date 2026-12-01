import {
  AGENT_LABEL,
  getRememberedCentralRoute,
  rememberCentralRoute,
  type CentralRouteResult,
  type RoutedAgent,
} from "@/server/agent-central-types";
import { resolveRoutePlan } from "@/server/agent-central-route-plan";
import {
  appendPendingHumansSummary,
  enrichCatalogAgents,
  enrichPanelRoutes,
  enrichProductQuestions,
  type SuggestedLink,
} from "@/server/agent-central-route-task-enrich";
import { listPendingApprovals } from "@/server/agent-central-pending";

export async function routeTask(rawIntent: string): Promise<CentralRouteResult> {
  const intent = rawIntent.trim();
  const remembered = getRememberedCentralRoute(intent);
  if (remembered) return remembered;

  const plan = await resolveRoutePlan(intent);
  const sku = plan.sku;
  const orderNumber = plan.orderNumber;

  const agents: RoutedAgent[] = ["AG-01"];
  if (plan.wantsExplore) agents.push("AG-02");
  if (plan.wantsMargin) agents.push("AG-04");
  if (plan.wantsContent) agents.push("AG-03");
  if (plan.wantsQuestions) agents.push("AG-05");
  if (plan.wantsOrders) agents.push("AG-06");
  if (plan.wantsCrm || plan.wantsInbox) agents.push("AG-07");
  if (plan.wantsInbox) agents.push("AG-11");

  const uniqueAgents = [...new Set(agents)];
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
    sku,
    uniqueAgents,
    summary,
    suggestedLinks,
  );

  enrichPanelRoutes(plan, sku, orderNumber, summary, suggestedLinks);
  await enrichProductQuestions(sku, plan.wantsQuestions, summary, suggestedLinks);
  await appendPendingHumansSummary(summary);

  const pending = await listPendingApprovals();

  const result: CentralRouteResult = {
    intent: intent || "(resumen general)",
    openaiUsed: plan.via === "openai",
    via: plan.via,
    costEstimateCop: plan.costEstimateCop,
    agents: uniqueAgents,
    summary,
    pending,
    explorerCount,
    marginNote,
    draftChannels,
    suggestedLinks,
  };
  rememberCentralRoute(result);
  return result;
}