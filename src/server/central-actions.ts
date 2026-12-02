"use server";

import { redirect } from "next/navigation";
import { runCentralRoute } from "@/server/central-actions-run";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";

export async function routeCentralAction(formData: FormData) {
  const access = await assertPanelAccess();
  if (!access || !hasPermission(access, "agents_manage")) redirect(access ? "/panel/agentes?error=sin-permiso" : "/ingresar");
  const intent = String(formData.get("intent") ?? "").trim(); if (!intent) redirect("/panel/agentes");
  redirect(await runCentralRoute(intent, access));
}
