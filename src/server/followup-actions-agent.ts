"use server";

import { redirect } from "next/navigation";
import { generateFollowupPriority } from "@/server/agent-followup-priority";
import { evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { clientesRedirect, requireCrmAccess } from "@/server/followup-actions-shared";

export { createSuggestedFollowupAction } from "@/server/followup-actions-agent-create";

export async function prioritizeFollowupsAction() {
  const access = await requireCrmAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");

  const policy = await evaluateAgentPolicy("AG-07");
  if (!policy.ok) {
    await recordAgentRun({
      agentId: "AG-07",
      status: "cancelled",
      summary: policy.reason,
      createdBy: access.user.id,
      actorName: access.actorName,
    });
    redirect(clientesRedirect({ agente: "AG-07", agenteError: policy.reason.slice(0, 280) }));
  }

  const pack = await generateFollowupPriority();
  const via = pack.via === "openai" ? "openai" : "plantilla";

  await recordAgentRun({
    agentId: "AG-07",
    status: "succeeded",
    costEstimateCop: pack.costEstimateCop,
    summary: [
      `Clientes priorizar ${via}`,
      `${pack.suggestions.length} sugerencia(s)`,
      "no creó tareas ni envió",
    ].join(" · "),
    createdBy: access.user.id,
    actorName: access.actorName,
  });

  redirect(clientesRedirect({ prioridad: "1" }));
}
