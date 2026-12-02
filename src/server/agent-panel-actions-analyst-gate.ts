import { evaluateAgentPolicy } from "@/server/agent-policy";
import { denyAnalystRun } from "@/server/agent-panel-actions-analyst-redirect";
type DenyArgs = Parameters<typeof denyAnalystRun>;
export async function gateAnalystRun(who: DenyArgs[0], toRentabilidad: DenyArgs[1], focusSku: DenyArgs[2], filters: DenyArgs[4]) {
  const policy = await evaluateAgentPolicy("AG-04");
  if (!policy.ok) await denyAnalystRun(who, toRentabilidad, focusSku, policy.reason, filters);
}
