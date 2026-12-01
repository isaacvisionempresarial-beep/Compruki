"use server";

import { redirect } from "next/navigation";
import { generateContentDrafts } from "@/server/agent-content";
import { agentDeniedRedirect, evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { agentesRedirect, requireAgentsAccess } from "@/server/agent-panel-actions-shared";
import { recordContentDraftsRun } from "@/server/agent-panel-actions-explorer-content-record";

export async function generateContentDraftsAction(formData: FormData) {
  const access = await requireAgentsAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");

  const sku = String(formData.get("sku") ?? "").trim().toUpperCase();
  const q = String(formData.get("q") ?? "").trim();
  const categoria = String(formData.get("categoria") ?? "").trim();

  if (!sku) redirect(agentesRedirect({ q, categoria }));

  const policy = await evaluateAgentPolicy("AG-03");
  if (!policy.ok) {
    await recordAgentRun({ agentId: "AG-03", status: "cancelled", summary: policy.reason,
      createdBy: access.user.id, actorName: access.actorName });
    redirect(agentDeniedRedirect("AG-03", policy.reason, { q, categoria, sku }));
  }

  const packed = await generateContentDrafts(sku);
  await recordContentDraftsRun(packed, sku, { userId: access.user.id, actorName: access.actorName });

  redirect(agentesRedirect({ q, categoria, sku }));
}
