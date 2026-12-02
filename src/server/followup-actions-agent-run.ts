import { redirect } from "next/navigation";
import { generateFollowupPriority } from "@/server/agent-followup-priority";
import { evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { clientesRedirect } from "@/server/followup-actions-shared";
export async function runPrioritizeFollowups(access: { user: { id: string }; actorName: string }) {
  const who = { createdBy: access.user.id, actorName: access.actorName }, policy = await evaluateAgentPolicy("AG-07");
  if (!policy.ok) { await recordAgentRun({ agentId: "AG-07", status: "cancelled", summary: policy.reason, ...who }); redirect(clientesRedirect({ agente: "AG-07", agenteError: policy.reason.slice(0, 280) })); }
  const pack = await generateFollowupPriority(), via = pack.via === "openai" ? "openai" : "plantilla";
  await recordAgentRun({ agentId: "AG-07", status: "succeeded", costEstimateCop: pack.costEstimateCop, summary: [`Clientes priorizar ${via}`, `${pack.suggestions.length} sugerencia(s)`, "no creó tareas ni envió"].join(" · "), ...who });
}
