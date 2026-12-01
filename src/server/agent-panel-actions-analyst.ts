"use server";

import { redirect } from "next/navigation";
import { agentDeniedRedirect, evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { generateAnalystReading } from "@/server/agent-tools";
import {
  agentesRedirect,
  rentabilidadRedirect,
  requireAgentsAccess,
} from "@/server/agent-panel-actions-shared";

export async function runAnalystAction(formData: FormData) {
  const access = await requireAgentsAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");

  const focusSku = String(formData.get("marginSku") ?? "").trim().toUpperCase();
  const q = String(formData.get("q") ?? "").trim();
  const categoria = String(formData.get("categoria") ?? "").trim();
  const sku = String(formData.get("sku") ?? "").trim();
  const returnTo = String(formData.get("returnTo") ?? "").trim();
  const toRentabilidad = returnTo === "rentabilidad";

  const policy = await evaluateAgentPolicy("AG-04");
  if (!policy.ok) {
    await recordAgentRun({
      agentId: "AG-04",
      status: "cancelled",
      summary: policy.reason,
      createdBy: access.user.id,
      actorName: access.actorName,
    });
    if (toRentabilidad) {
      redirect(
        rentabilidadRedirect({
          marginSku: focusSku || undefined,
          agente: "AG-04",
          agenteError: policy.reason.slice(0, 280),
        }),
      );
    }
    redirect(agentDeniedRedirect("AG-04", policy.reason, { q, categoria, sku, marginSku: focusSku || undefined }));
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

  if (toRentabilidad) {
    redirect(rentabilidadRedirect({ marginSku: focusSku || undefined, lectura: "1" }));
  }
  redirect(agentesRedirect({ q, categoria, sku, marginSku: focusSku || undefined, lectura: "1" }));
}