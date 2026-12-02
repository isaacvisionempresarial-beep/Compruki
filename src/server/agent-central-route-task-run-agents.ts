import { rememberCentralRoute, type CentralRouteResult, type RoutePlan, type RoutedAgent } from "@/server/agent-central-types";
import { assembleCentralRouteResult } from "@/server/agent-central-route-task-run-agents-build";

export async function buildCentralRouteResult(intent: string, plan: RoutePlan): Promise<CentralRouteResult> {
  const picks: [boolean, RoutedAgent][] = [
    [true, "AG-01"], [plan.wantsExplore, "AG-02"], [plan.wantsMargin, "AG-04"], [plan.wantsContent, "AG-03"], [plan.wantsQuestions, "AG-05"],
    [plan.wantsOrders, "AG-06"], [plan.wantsCrm || plan.wantsInbox, "AG-07"], [plan.wantsInbox, "AG-11"],
  ];
  const uniqueAgents = [...new Set(picks.filter(([on]) => on).map(([, agent]) => agent))];
  const result = await assembleCentralRouteResult(intent, plan, uniqueAgents);
  rememberCentralRoute(result);
  return result;
}
