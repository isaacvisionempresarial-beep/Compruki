"use server";

import { redirect } from "next/navigation";
import { evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { generateSupportDraft } from "@/server/agent-support-draft";
import {
  orderSectionHref,
  redirectMissingOrder,
  redirectWithoutAgentsAccess,
  requireAgentsAccess,
} from "@/server/order-agent-actions-shared";

export async function runSupportDraftAction(formData: FormData) {
  const access = await requireAgentsAccess();
  if (!access) redirectWithoutAgentsAccess();

  const number = String(formData.get("orderNumber") ?? "").trim();
  if (!number) redirectMissingOrder();

  const policy = await evaluateAgentPolicy("AG-09");
  if (!policy.ok) {
    await recordAgentRun({
      agentId: "AG-09",
      status: "cancelled",
      summary: policy.reason,
      createdBy: access.user.id,
      actorName: access.actorName,
    });
    redirect(
      orderSectionHref(number, "pedido-posventa", {
        agente: "AG-09",
        agenteError: policy.reason.slice(0, 280),
      }),
    );
  }

  const draft = await generateSupportDraft(number);
  const via = draft?.via === "openai" ? "openai" : "plantilla";

  await recordAgentRun({
    agentId: "AG-09",
    status: draft ? "succeeded" : "failed",
    costEstimateCop: draft?.costEstimateCop ?? 0,
    summary: draft
      ? [`Posventa ${via}`, draft.orderNumber, ...draft.bullets.slice(0, 2), "no resolvió solo"].join(" · ")
      : `Posventa · pedido ${number} no encontrado`,
    createdBy: access.user.id,
    actorName: access.actorName,
  });

  redirect(orderSectionHref(number, "pedido-posventa", { borradorPosventa: "1" }));
}
