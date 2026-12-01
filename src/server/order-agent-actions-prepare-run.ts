import { generateOrderPrepare } from "@/server/agent-order-prepare";
import { recordAgentRun } from "@/server/agent-runs";

type Access = { user: { id: string }; actorName: string };

export async function recordOrderPrepareRun(access: Access, number: string) {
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
}
