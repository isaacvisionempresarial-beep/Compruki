import { redirect } from "next/navigation";
import { recordAgentRun } from "@/server/agent-runs";
import type { generateOrderReading } from "@/server/agent-order-reading";
import { recordAgentPolicyDenied } from "@/server/order-agent-actions-denied";
import { orderReadingHref, type requireAgentsAccess } from "@/server/order-agent-actions-shared";

type Access = NonNullable<Awaited<ReturnType<typeof requireAgentsAccess>>>;

export async function denyOrderReading(number: string, access: Access, reason: string): Promise<never> {
  await recordAgentPolicyDenied("AG-06", access, reason);
  redirect(orderReadingHref(number, { agente: "AG-06", agenteError: reason.slice(0, 280) }));
}

export async function recordOrderReadingRun(number: string, access: Access, reading: Awaited<ReturnType<typeof generateOrderReading>>) {
  const via = reading?.via === "openai" ? "openai" : "cifras";
  await recordAgentRun({
    agentId: "AG-06", status: reading ? "succeeded" : "failed", costEstimateCop: reading?.costEstimateCop ?? 0, createdBy: access.user.id, actorName: access.actorName,
    summary: reading ? [`Gestor ${via}`, reading.orderNumber, ...reading.bullets.slice(0, 2)].join(" · ") : `Gestor · pedido ${number} no encontrado`,
  });
}
