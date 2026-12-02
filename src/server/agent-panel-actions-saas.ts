"use server";
import { redirect } from "next/navigation";
import { agentesRedirect, requireAgentsAccess } from "@/server/agent-panel-actions-shared";
import { readSaasGuideFilters } from "@/server/agent-panel-actions-saas-filters";
import { runSaasGuide } from "@/server/agent-panel-actions-saas-run";
export async function generateSaasGuideAction(formData: FormData) {
  const access = await requireAgentsAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");
  const filters = readSaasGuideFilters(formData);
  await runSaasGuide(access, filters);
  redirect(agentesRedirect({ ...filters, guia: "1" }));
}
