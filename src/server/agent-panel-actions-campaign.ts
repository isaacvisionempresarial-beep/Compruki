"use server";

import { redirect } from "next/navigation";
import { runCampaignDraft } from "@/server/agent-panel-actions-campaign-run";
import { agentesRedirect, requireAgentsAccess } from "@/server/agent-panel-actions-shared";

export async function generateCampaignDraftAction(formData: FormData) {
  const access = await requireAgentsAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");

  const campanaSku = String(formData.get("campanaSku") ?? "").trim().toUpperCase();
  const q = String(formData.get("q") ?? "").trim();
  const categoria = String(formData.get("categoria") ?? "").trim();
  const sku = String(formData.get("sku") ?? "").trim();
  const who = { createdBy: access.user.id, actorName: access.actorName };

  if (!campanaSku) redirect(agentesRedirect({ q, categoria, sku }));
  redirect(await runCampaignDraft(campanaSku, { q, categoria, sku }, who));
}
