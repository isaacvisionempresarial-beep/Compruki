"use server";

import { redirect } from "next/navigation";
import { evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { generateAnalystReading } from "@/server/agent-tools";
import { requireAgentsAccess } from "@/server/agent-panel-actions-shared";
import { readAnalystForm, recordAnalystRun } from "@/server/agent-panel-actions-analyst-form";
import { redirectAnalystDenied, redirectAnalystSuccess } from "@/server/agent-panel-actions-analyst-redirect";

export async function runAnalystAction(formData: FormData) {
  const access = await requireAgentsAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");

  const { focusSku, filters, toRentabilidad } = readAnalystForm(formData);
  const who = { createdBy: access.user.id, actorName: access.actorName };

  const policy = await evaluateAgentPolicy("AG-04");
  if (!policy.ok) {
    await recordAgentRun({ agentId: "AG-04", status: "cancelled", summary: policy.reason, ...who });
    redirectAnalystDenied(toRentabilidad, focusSku, policy.reason, filters);
  }

  const reading = await generateAnalystReading(focusSku || undefined);
  await recordAnalystRun(reading, focusSku, who);
  redirectAnalystSuccess(toRentabilidad, focusSku, filters);
}
