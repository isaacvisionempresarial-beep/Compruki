"use server";

import { redirect } from "next/navigation";
import { generateFollowupPriority } from "@/server/agent-followup-priority";
import { evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { normalizeFollowupStage } from "@/lib/crm-pipeline";
import { createFollowup } from "@/server/followups";
import { clientesRedirect, requireCrmAccess } from "@/server/followup-actions-shared";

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

export async function createSuggestedFollowupAction(formData: FormData) {
  const access = await requireCrmAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");

  const phone = String(formData.get("phone") ?? "").trim();
  const customerName = String(formData.get("customerName") ?? "").trim();
  const orderNumber = String(formData.get("orderNumber") ?? "").trim();
  const note = String(formData.get("note") ?? "").trim();
  const stage = normalizeFollowupStage(String(formData.get("stage") ?? "nuevo"));

  const result = await createFollowup({
    phone,
    customerName,
    orderNumber,
    note,
    stage,
    createdBy: access.actorName,
  });

  if (result.error) {
    redirect(clientesRedirect({ error: result.error.slice(0, 200), prioridad: "1" }, formData));
  }
  redirect(
    clientesRedirect(
      {
        creado: "1",
        prioridad: "1",
        ...(result.syncWarning ? { aviso: "sync" } : {}),
      },
      formData,
    ),
  );
}