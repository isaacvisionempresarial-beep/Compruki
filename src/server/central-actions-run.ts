import { routeTask } from "@/server/agent-central";
import { agentDeniedRedirect, evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { centralRunRecord } from "@/server/central-actions-summary";
import type { PanelAccess } from "@/server/panel-auth-types";

/** Corre AG-01 si la política lo permite y devuelve la URL de redirección. */
export async function runCentralRoute(intent: string, access: PanelAccess): Promise<string> {
  const policy = await evaluateAgentPolicy("AG-01");
  if (!policy.ok) { await recordAgentRun({ agentId: "AG-01", status: "cancelled", summary: policy.reason, createdBy: access.user.id, actorName: access.actorName }); return agentDeniedRedirect("AG-01", policy.reason, { intent }); }
  await recordAgentRun(centralRunRecord(await routeTask(intent), access));
  return `/panel/agentes?intent=${encodeURIComponent(intent)}`;
}
