"use server";

import { redirect } from "next/navigation";
import { generateCustomerMessageDraft } from "@/server/agent-customer-draft";
import { evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import {
  orderSectionHref,
  redirectMissingOrder,
  redirectWithoutAgentsAccess,
  requireAgentsAccess,
} from "@/server/order-agent-actions-shared";

export async function runCustomerDraftAction(formData: FormData) {
  const access = await requireAgentsAccess();
  if (!access) redirectWithoutAgentsAccess();

  const number = String(formData.get("orderNumber") ?? "").trim();
  if (!number) redirectMissingOrder();

  const policy = await evaluateAgentPolicy("AG-07");
  if (!policy.ok) {
    await recordAgentRun({
      agentId: "AG-07",
      status: "cancelled",
      summary: policy.reason,
      createdBy: access.user.id,
      actorName: access.actorName,
    });
    redirect(
      orderSectionHref(number, "pedido-mensaje", {
        agente: "AG-07",
        agenteError: policy.reason.slice(0, 280),
      }),
    );
  }

  const draft = await generateCustomerMessageDraft(number);
  const via = draft?.via === "openai" ? "openai" : "plantilla";

  await recordAgentRun({
    agentId: "AG-07",
    status: draft ? "succeeded" : "failed",
    costEstimateCop: draft?.costEstimateCop ?? 0,
    summary: draft
      ? [`Clientes ${via}`, draft.orderNumber, draft.text.slice(0, 120), "no se envió"].join(" · ")
      : `Clientes · pedido ${number} no encontrado`,
    createdBy: access.user.id,
    actorName: access.actorName,
  });

  redirect(orderSectionHref(number, "pedido-mensaje", { borradorMensaje: "1" }));
}
