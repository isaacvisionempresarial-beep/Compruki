"use server";

import { redirect } from "next/navigation";
import { generateContentDrafts } from "@/server/agent-content";
import { exploreCatalog } from "@/server/agent-explorer";
import { agentDeniedRedirect, evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import {
  agentPanelCountWord,
  agentesRedirect,
  requireAgentsAccess,
} from "@/server/agent-panel-actions-shared";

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
      `${agentPanelCountWord(shortlist.results.length, "producto", "productos")} en shortlist`,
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