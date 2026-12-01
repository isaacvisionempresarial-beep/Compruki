"use server";

import { redirect } from "next/navigation";
import { generateOrderPrepare } from "@/server/agent-order-prepare";
import { evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import {
  orderSectionHref,
  redirectMissingOrder,
  redirectWithoutAgentsAccess,
  requireAgentsAccess,
} from "@/server/order-agent-actions-shared";

export async function runOrderPrepareAction(formData: FormData) {
  const access = await requireAgentsAccess();
  if (!access) redirectWithoutAgentsAccess();

  const number = String(formData.get("orderNumber") ?? "").trim();
  if (!number) redirectMissingOrder();

  const policy = await evaluateAgentPolicy("AG-06");
  if (!policy.ok) {
    await recordAgentRun({
      agentId: "AG-06",
      status: "cancelled",
      summary: policy.reason,
      createdBy: access.user.id,
      actorName: access.actorName,
    });
    redirect(
      orderSectionHref(number, "pedido-preparar", {
        agente: "AG-06",
        agenteError: policy.reason.slice(0, 280),
      }),
    );
  }

  const pack = await generateOrderPrepare(number);
  const via = pack?.via === "openai" ? "openai" : "plantilla";

  await recordAgentRun({
    agentId: "AG-06",
    status: pack ? "succeeded" : "failed",
    costEstimateCop: pack?.costEstimateCop ?? 0,
    summary: pack
      ? [
          `Pedidos preparar ${via}`,
          pack.orderNumber,
          pack.ready ? "sin bloqueos" : `${pack.blockers.length} bloqueo(s)`,
          "no cambió estado ni envió",
        ].join(" · ")
      : `Pedidos preparar · pedido ${number} no encontrado`,
    createdBy: access.user.id,
    actorName: access.actorName,
  });

  redirect(orderSectionHref(number, "pedido-preparar", { prepararPedido: "1" }));
}
