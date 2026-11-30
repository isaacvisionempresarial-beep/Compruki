"use server";

import { redirect } from "next/navigation";
import { generateCampaignDraft } from "@/server/agent-campaign-draft";
import { agentDeniedRedirect, evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { generateSaasGuide } from "@/server/agent-saas-guide";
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

export async function generateCampaignDraftAction(formData: FormData) {
  const access = await requireAgentsAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");

  const campanaSku = String(formData.get("campanaSku") ?? "").trim().toUpperCase();
  const q = String(formData.get("q") ?? "").trim();
  const categoria = String(formData.get("categoria") ?? "").trim();
  const sku = String(formData.get("sku") ?? "").trim();

  if (!campanaSku) redirect(agentesRedirect({ q, categoria, sku }));

  const policy = await evaluateAgentPolicy("AG-08");
  if (!policy.ok) {
    await recordAgentRun({
      agentId: "AG-08",
      status: "cancelled",
      summary: policy.reason,
      createdBy: access.user.id,
      actorName: access.actorName,
    });
    redirect(agentDeniedRedirect("AG-08", policy.reason, { q, categoria, sku, campanaSku }));
  }

  const draft = await generateCampaignDraft(campanaSku);
  const via = draft?.via === "openai" ? "openai" : "plantilla";

  await recordAgentRun({
    agentId: "AG-08",
    status: draft ? "succeeded" : "failed",
    costEstimateCop: draft?.costEstimateCop ?? 0,
    summary: draft
      ? `Publicidad ${via} · ${draft.sku} · ${draft.headline.slice(0, 80)} · no compró anuncios ni publicó`
      : `Publicidad · SKU ${campanaSku} no encontrado en catálogo local`,
    createdBy: access.user.id,
    actorName: access.actorName,
  });

  redirect(agentesRedirect({ q, categoria, sku, campanaSku, campana: "1" }));
}

export async function generateSaasGuideAction(formData: FormData) {
  const access = await requireAgentsAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");

  const q = String(formData.get("q") ?? "").trim();
  const categoria = String(formData.get("categoria") ?? "").trim();
  const sku = String(formData.get("sku") ?? "").trim();
  const campanaSku = String(formData.get("campanaSku") ?? "").trim();

  const policy = await evaluateAgentPolicy("AG-10");
  if (!policy.ok) {
    await recordAgentRun({
      agentId: "AG-10",
      status: "cancelled",
      summary: policy.reason,
      createdBy: access.user.id,
      actorName: access.actorName,
    });
    redirect(agentDeniedRedirect("AG-10", policy.reason, { q, categoria, sku, campanaSku }));
  }

  const guide = await generateSaasGuide(access.tenantName);
  const via = guide.via === "openai" ? "openai" : "plantilla";

  await recordAgentRun({
    agentId: "AG-10",
    status: "succeeded",
    costEstimateCop: guide.costEstimateCop,
    summary: [
      `SaaS ${via}`,
      guide.scoreLabel,
      guide.nextFocus.slice(0, 120),
      "no abrió ticket",
    ].join(" · "),
    createdBy: access.user.id,
    actorName: access.actorName,
  });

  redirect(agentesRedirect({ q, categoria, sku, campanaSku, guia: "1" }));
}