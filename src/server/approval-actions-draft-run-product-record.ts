import { recordAgentRun } from "@/server/agent-runs";
export async function recordOwnerDraftRun(access: { user: { id: string }; actorName: string }, productSku: string, question: string, result: { via: string; costEstimateCop: number }) {
  await recordAgentRun({
    agentId: "AG-05", status: "succeeded", summary: `Borrador dueño (${result.via}) · ${productSku} · ${question.slice(0, 80)}`,
    costEstimateCop: result.costEstimateCop, createdBy: access.user.id, actorName: access.actorName,
  });
}
