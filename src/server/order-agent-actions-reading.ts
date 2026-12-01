"use server";

import { redirect } from "next/navigation";
import { generateOrderReading } from "@/server/agent-order-reading";
import { evaluateAgentPolicy } from "@/server/agent-policy";
import { orderReadingHref, redirectMissingOrder, redirectWithoutAgentsAccess, requireAgentsAccess } from "@/server/order-agent-actions-shared";
import { denyOrderReading, recordOrderReadingRun } from "@/server/order-agent-actions-reading-run";

export async function runOrderReadingAction(formData: FormData) {
  const access = await requireAgentsAccess();
  if (!access) redirectWithoutAgentsAccess();
  const number = String(formData.get("orderNumber") ?? "").trim();
  if (!number) redirectMissingOrder();

  const policy = await evaluateAgentPolicy("AG-06");
  if (!policy.ok) await denyOrderReading(number, access, policy.reason);

  await recordOrderReadingRun(number, access, await generateOrderReading(number));
  redirect(orderReadingHref(number, { lecturaPedido: "1" }));
}
