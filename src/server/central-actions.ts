"use server";

import { redirect } from "next/navigation";
import { routeTask } from "@/server/agent-central";
import { agentDeniedRedirect, evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { centralRunRecord } from "@/server/central-actions-summary";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";

export async function routeCentralAction(formData: FormData) {
  const access = await assertPanelAccess();
  if (!access || !hasPermission(access, "agents_manage")) redirect(access ? "/panel/agentes?error=sin-permiso" : "/ingresar");
  const intent = String(formData.get("intent") ?? "").trim(); if (!intent) redirect("/panel/agentes");
  const policy = await evaluateAgentPolicy("AG-01");
  if (!policy.ok) {
    await recordAgentRun({ agentId: "AG-01", status: "cancelled", summary: policy.reason, createdBy: access.user.id, actorName: access.actorName });
    redirect(agentDeniedRedirect("AG-01", policy.reason, { intent }));
  }
  await recordAgentRun(centralRunRecord(await routeTask(intent), access));
  redirect(`/panel/agentes?intent=${encodeURIComponent(intent)}`);
}
