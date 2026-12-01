import { recordAgentRun } from "@/server/agent-runs";

export async function recordAgentPolicyDenied(
  agentId: string,
  access: { user: { id: string }; actorName: string },
  reason: string,
) {
  await recordAgentRun({
    agentId,
    status: "cancelled",
    summary: reason,
    createdBy: access.user.id,
    actorName: access.actorName,
  });
}
