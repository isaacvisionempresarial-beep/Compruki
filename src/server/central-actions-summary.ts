import type { routeTask } from "@/server/agent-central";
import type { PanelAccess } from "@/server/panel-auth-types";

/** Corrida exitosa de Central para el historial de agentes (resumen + costo + quién la pidió). */
export function centralRunRecord(result: Awaited<ReturnType<typeof routeTask>>, access: PanelAccess) {
  const via = result.via === "openai" ? "openai" : "reglas";
  const summary = [`Central ${via}`, `Intención: ${result.intent}`, `Agentes: ${result.agents.join(", ")}`, ...result.summary.slice(0, 6)].join(" · ");
  return { agentId: "AG-01" as const, status: "succeeded" as const, summary, costEstimateCop: result.costEstimateCop, createdBy: access.user.id, actorName: access.actorName };
}
