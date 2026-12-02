import { redirect } from "next/navigation";
import { evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { orderSectionHref } from "@/server/order-agent-actions-shared";
import { recordOrderPrepareRun } from "@/server/order-agent-actions-prepare-run";

export async function runOrderPrepareFlow(access: Parameters<typeof recordOrderPrepareRun>[0], number: string) {
  const policy = await evaluateAgentPolicy("AG-06");
  if (!policy.ok) {
    await recordAgentRun({ agentId: "AG-06", status: "cancelled", summary: policy.reason, createdBy: access.user.id, actorName: access.actorName });
    redirect(orderSectionHref(number, "pedido-preparar", { agente: "AG-06", agenteError: policy.reason.slice(0, 280) }));
  }
  await recordOrderPrepareRun(access, number);
  redirect(orderSectionHref(number, "pedido-preparar", { prepararPedido: "1" }));
}
