"use server";
import { redirectMissingOrder, redirectWithoutAgentsAccess, requireAgentsAccess } from "@/server/order-agent-actions-shared";
import { runSupportDraftFlow } from "@/server/order-agent-actions-support-flow";
export async function runSupportDraftAction(formData: FormData) {
  const access = await requireAgentsAccess(); if (!access) redirectWithoutAgentsAccess();
  const number = String(formData.get("orderNumber") ?? "").trim(); if (!number) redirectMissingOrder();
  return runSupportDraftFlow(number, { createdBy: access.user.id, actorName: access.actorName });
}
