import {
  getRememberedCentralRoute,
  type CentralRouteResult,
} from "@/server/agent-central-types";
import { resolveRoutePlan } from "@/server/agent-central-route-plan";
import { buildCentralRouteResult } from "@/server/agent-central-route-task-run-agents";

export async function routeTask(rawIntent: string): Promise<CentralRouteResult> {
  const intent = rawIntent.trim();
  const remembered = getRememberedCentralRoute(intent);
  if (remembered) return remembered;

  const plan = await resolveRoutePlan(intent);
  return buildCentralRouteResult(intent, plan);
}
