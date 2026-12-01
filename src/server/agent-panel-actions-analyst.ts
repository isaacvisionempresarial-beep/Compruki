"use server";

import { redirect } from "next/navigation";
import { evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { generateAnalystReading } from "@/server/agent-tools";
import { requireAgentsAccess } from "@/server/agent-panel-actions-shared";
import { redirectAnalystDenied, redirectAnalystSuccess } from "@/server/agent-panel-actions-analyst-redirect";

export async function runAnalystAction(formData: FormData) {
  const access = await requireAgentsAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");

  const field = (name: string) => String(formData.get(name) ?? "").trim();
  const focusSku = field("marginSku").toUpperCase();
  const filters = { q: field("q"), categoria: field("categoria"), sku: field("sku") };
  const toRentabilidad = field("returnTo") === "rentabilidad";
  const who = { createdBy: access.user.id, actorName: access.actorName };

  const policy = await evaluateAgentPolicy("AG-04");
  if (!policy.ok) {
    await recordAgentRun({ agentId: "AG-04", status: "cancelled", summary: policy.reason, ...who });
    redirectAnalystDenied(toRentabilidad, focusSku, policy.reason, filters);
  }

  const reading = await generateAnalystReading(focusSku || undefined);
  const via = reading.via === "openai" ? "openai" : "cifras";
  const missingFocus = Boolean(focusSku) && reading.bullets.some((line) => line.includes("no está en el catálogo"));
  await recordAgentRun({
    agentId: "AG-04", status: missingFocus ? "failed" : "succeeded",
    costEstimateCop: reading.costEstimateCop,
    summary: [`Analista ${via}`, focusSku ? `SKU ${focusSku}` : "catálogo completo", ...reading.bullets.slice(0, 3)]
      .join(" · "),
    ...who,
  });
  redirectAnalystSuccess(toRentabilidad, focusSku, filters);
}
