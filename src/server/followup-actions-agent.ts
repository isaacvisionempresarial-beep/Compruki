"use server";
import { redirect } from "next/navigation";
import { clientesRedirect, requireCrmAccess } from "@/server/followup-actions-shared";
import { runPrioritizeFollowups } from "@/server/followup-actions-agent-run";
export { createSuggestedFollowupAction } from "@/server/followup-actions-agent-create";
export async function prioritizeFollowupsAction() {
  const access = await requireCrmAccess(); if (!access) redirect("/ingresar?error=sin-acceso");
  await runPrioritizeFollowups(access);
  redirect(clientesRedirect({ prioridad: "1" }));
}
