"use server";

import { redirect } from "next/navigation";
import { runCampaignDraft } from "@/server/agent-panel-actions-campaign-run";
import { agentesRedirect, requireAgentsAccess } from "@/server/agent-panel-actions-shared";

export async function generateCampaignDraftAction(formData: FormData) {
  const access = await requireAgentsAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");
  const field = (key: string) => String(formData.get(key) ?? "").trim(), campanaSku = field("campanaSku").toUpperCase();
  const [q, categoria, sku] = [field("q"), field("categoria"), field("sku")], who = { createdBy: access.user.id, actorName: access.actorName };
  if (!campanaSku) redirect(agentesRedirect({ q, categoria, sku }));
  redirect(await runCampaignDraft(campanaSku, { q, categoria, sku }, who));
}
