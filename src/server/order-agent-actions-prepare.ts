"use server";

import { redirectMissingOrder, redirectWithoutAgentsAccess, requireAgentsAccess } from "@/server/order-agent-actions-shared";
import { runOrderPrepareFlow } from "@/server/order-agent-actions-prepare-flow";

export async function runOrderPrepareAction(formData: FormData) {
  const access = await requireAgentsAccess();
  if (!access) redirectWithoutAgentsAccess();
  const number = String(formData.get("orderNumber") ?? "").trim(); if (!number) redirectMissingOrder();
  return runOrderPrepareFlow(access, number);
}
