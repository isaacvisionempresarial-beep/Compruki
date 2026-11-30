"use server";

import { redirect } from "next/navigation";
import { generateCampaignDraft } from "@/server/agent-campaign-draft";
import { generateContentDrafts } from "@/server/agent-content";
import { exploreCatalog } from "@/server/agent-explorer";
import { agentDeniedRedirect, evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { generateSaasGuide } from "@/server/agent-saas-guide";
import { generateAnalystReading } from "@/server/agent-tools";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";

async function requireAgentsAccess() {
  const access = await assertPanelAccess();
  if (!access) return null;
  if (!hasPermission(access, "agents_manage")) return null;
  return access;
}

function agentesRedirect(params: Record<string, string | undefined>) {
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    const trimmed = value?.trim();
    if (trimmed) sp.set(key, trimmed);
  }
  const query = sp.toString();
  return query ? `/panel/agentes?${query}` : "/panel/agentes";
}

function countWord(count: number, one: string, many: string) {
  return `${count} ${count === 1 ? one : many}`;
}

export async function searchExplorerAction(formData: FormData) {
  const access = await requireAgentsAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");

  const q = String(formData.get("q") ?? "").trim();
  const categoria = String(formData.get("categoria") ?? "").trim();
  const sku = String(formData.get("sku") ?? "").trim();

  const policy = await evaluateAgentPolicy("AG-02");
  if (!policy.ok) {
    await recordAgentRun({
      agentId: "AG-02",
      status: "cancelled",
      summary: policy.reason,
      createdBy: access.user.id,
      actorName: access.actorName,
    });
    redirect(agentDeniedRedirect("AG-02", policy.reason, { q, categoria, sku }));
  }

  const shortlist = await exploreCatalog(q, categoria);
  const via = shortlist.via === "openai" ? "openai" : "local";
  const filters = [q ? `«${q}»` : null, categoria ? `categoría ${categoria}` : null].filter(Boolean).join(", ");

  await recordAgentRun({
    agentId: "AG-02",
    status: "succeeded",
    costEstimateCop: shortlist.costEstimateCop,
    summary: [
      `Explorador ${via}`,
      filters || "sin filtros",
      `${countWord(shortlist.results.length, "producto", "productos")} en shortlist`,
      "no cambia el catálogo",
      ...shortlist.bullets.slice(0, 2),
    ].join(" · "),
    createdBy: access.user.id,
    actorName: access.actorName,
  });

  redirect(agentesRedirect({ q, categoria, sku, explorado: "1" }));
}

export async function generateContentDraftsAction(formData: FormData) {
  const access = await requireAgentsAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");

  const sku = String(formData.get("sku") ?? "").trim().toUpperCase();
  const q = String(formData.get("q") ?? "").trim();
  const categoria = String(formData.get("categoria") ?? "").trim();

  if (!sku) redirect(agentesRedirect({ q, categoria }));

  const policy = await evaluateAgentPolicy("AG-03");
  if (!policy.ok) {
    await recordAgentRun({
      agentId: "AG-03",
      status: "cancelled",
      summary: policy.reason,
      createdBy: access.user.id,
      actorName: access.actorName,
    });
    redirect(agentDeniedRedirect("AG-03", policy.reason, { q, categoria, sku }));
  }

  const packed = await generateContentDrafts(sku);
  const channels = packed?.drafts.map((draft) => draft.channel) ?? [];
  const via = packed?.via ?? "plantilla";

  await recordAgentRun({
    agentId: "AG-03",
    status: packed ? "succeeded" : "failed",
    costEstimateCop: packed?.costEstimateCop ?? 0,
    summary: packed
      ? `Creador ${via} · ${sku} · ${channels.join(", ") || "ninguno"} · no se guardaron ni se publicaron. El precio no cambió`
      : `Creador · SKU ${sku} no encontrado en catálogo local`,
    createdBy: access.user.id,
    actorName: access.actorName,
  });

  redirect(agentesRedirect({ q, categoria, sku }));
}

function rentabilidadRedirect(params: Record<string, string | undefined>) {
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    const trimmed = value?.trim();
    if (trimmed) sp.set(key, trimmed);
  }
  const query = sp.toString();
  return query ? `/panel/rentabilidad?${query}` : "/panel/rentabilidad";
}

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
