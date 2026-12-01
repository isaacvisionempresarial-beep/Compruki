"use server";

import { redirect } from "next/navigation";
import { generateCustomerMessageDraft } from "@/server/agent-customer-draft";
import { evaluateAgentPolicy } from "@/server/agent-policy";
import { recordCustomerRun } from "@/server/order-agent-actions-customer-record";
import { recordAgentPolicyDenied } from "@/server/order-agent-actions-denied";
import { orderSectionHref, redirectMissingOrder, redirectWithoutAgentsAccess, requireAgentsAccess } from "@/server/order-agent-actions-shared";

export async function runCustomerDraftAction(formData: FormData) {
  const access = await requireAgentsAccess();
  if (!access) redirectWithoutAgentsAccess();

  const number = String(formData.get("orderNumber") ?? "").trim();
  if (!number) redirectMissingOrder();

  const policy = await evaluateAgentPolicy("AG-07");
  if (!policy.ok) {
    await recordAgentPolicyDenied("AG-07", access, policy.reason);
    redirect(orderSectionHref(number, "pedido-mensaje", { agente: "AG-07", agenteError: policy.reason.slice(0, 280) }));
  }

  const draft = await generateCustomerMessageDraft(number);

  await recordCustomerRun(draft, number, access);

  redirect(orderSectionHref(number, "pedido-mensaje", { borradorMensaje: "1" }));
}
