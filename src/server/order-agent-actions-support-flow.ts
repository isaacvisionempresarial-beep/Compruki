import { redirect } from "next/navigation";
import { evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { generateSupportDraft } from "@/server/agent-support-draft";
import { recordSupportRun } from "@/server/order-agent-actions-support-record";
import { orderSectionHref } from "@/server/order-agent-actions-shared";

export async function runSupportDraftFlow(number: string, who: { createdBy: string; actorName: string }) {
  const policy = await evaluateAgentPolicy("AG-09");
  if (!policy.ok) {
    await recordAgentRun({ agentId: "AG-09", status: "cancelled", summary: policy.reason, ...who });
    redirect(orderSectionHref(number, "pedido-posventa", { agente: "AG-09", agenteError: policy.reason.slice(0, 280) }));
  }
  await recordSupportRun(await generateSupportDraft(number), number, who); redirect(orderSectionHref(number, "pedido-posventa", { borradorPosventa: "1" }));
}
