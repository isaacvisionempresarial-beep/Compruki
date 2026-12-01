"use server";

import { redirect } from "next/navigation";
import { evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { generateAnalystReading } from "@/server/agent-tools";
import { requireAgentsAccess } from "@/server/agent-panel-actions-shared";
import {
  redirectAnalystDenied,
  redirectAnalystSuccess,
} from "@/server/agent-panel-actions-analyst-redirect";

export async function runAnalystAction(formData: FormData) {
  const access = await requireAgentsAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");

  const focusSku = String(formData.get("marginSku") ?? "").trim().toUpperCase();
  const filters = {
    q: String(formData.get("q") ?? "").trim(),
    categoria: String(formData.get("categoria") ?? "").trim(),
    sku: String(formData.get("sku") ?? "").trim(),
  };
  const toRentabilidad = String(formData.get("returnTo") ?? "").trim() === "rentabilidad";

  const policy = await evaluateAgentPolicy("AG-04");
  if (!policy.ok) {
    await recordAgentRun({
      agentId: "AG-04",
      status: "cancelled",
      summary: policy.reason,
      createdBy: access.user.id,
      actorName: access.actorName,
    });
    redirectAnalystDenied(toRentabilidad, focusSku, policy.reason, filters);
  }

  const reading = await generateAnalystReading(focusSku || undefined);
  const via = reading.via === "openai" ? "openai" : "cifras";
  const missingFocus = Boolean(focusSku) && reading.bullets.some((line) => line.includes("no está en el catálogo"));

  await recordAgentRun({
    agentId: "AG-04",
    status: missingFocus ? "failed" : "succeeded",
    costEstimateCop: reading.costEstimateCop,
    summary: [
      `Analista ${via}`,
      focusSku ? `SKU ${focusSku}` : "catálogo completo",
      ...reading.bullets.slice(0, 3),
    ].join(" · "),
    createdBy: access.user.id,
    actorName: access.actorName,
  });

  redirectAnalystSuccess(toRentabilidad, focusSku, filters);
}
