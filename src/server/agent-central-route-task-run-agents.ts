import {
  rememberCentralRoute,
  type CentralRouteResult,
  type RoutePlan,
  type RoutedAgent,
} from "@/server/agent-central-types";
import { assembleCentralRouteResult } from "@/server/agent-central-route-task-run-agents-build";

export async function buildCentralRouteResult(
  intent: string,
  plan: RoutePlan,
): Promise<CentralRouteResult> {
  const agents: RoutedAgent[] = ["AG-01"];
  if (plan.wantsExplore) agents.push("AG-02");
  if (plan.wantsMargin) agents.push("AG-04");
  if (plan.wantsContent) agents.push("AG-03");
  if (plan.wantsQuestions) agents.push("AG-05");
  if (plan.wantsOrders) agents.push("AG-06");
  if (plan.wantsCrm || plan.wantsInbox) agents.push("AG-07");
  if (plan.wantsInbox) agents.push("AG-11");

  const uniqueAgents = [...new Set(agents)];
  const result = await assembleCentralRouteResult(intent, plan, uniqueAgents);
  rememberCentralRoute(result);
  return result;
}
