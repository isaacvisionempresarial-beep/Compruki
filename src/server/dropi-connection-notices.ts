"use server";
import type { DropiEnqueueState } from "@/lib/dropi-provider";
import { assertPanelAccess } from "@/server/panel-auth";
import { runOperationalNotice } from "@/server/dropi-connection-notices-run";
export { syncQueueWithOrderIncident } from "@/server/dropi-connection-notices-mark";
export async function recordOperationalNotice(_state: DropiEnqueueState, formData: FormData): Promise<DropiEnqueueState> {
  const access = await assertPanelAccess(); if (!access) return { error: "Entra al panel para dejar el aviso.", message: null };
  return runOperationalNotice(String(formData.get("orderId") ?? "").trim(), access.actorName);
}
