import { redirect } from "next/navigation";
import { agentDeniedRedirect } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { agentesRedirect, rentabilidadRedirect } from "@/server/agent-panel-actions-shared";

type Filters = { q: string; categoria: string; sku: string };

export function redirectAnalystDenied(toRentabilidad: boolean, focusSku: string, reason: string, filters: Filters) {
  if (toRentabilidad) redirect(rentabilidadRedirect({ marginSku: focusSku || undefined, agente: "AG-04", agenteError: reason.slice(0, 280) }));
  redirect(agentDeniedRedirect("AG-04", reason, { q: filters.q, categoria: filters.categoria, sku: filters.sku, marginSku: focusSku || undefined }));
}

export async function denyAnalystRun(who: { createdBy: string; actorName: string }, toRentabilidad: boolean, focusSku: string, reason: string, filters: Filters) {
  await recordAgentRun({ agentId: "AG-04", status: "cancelled", summary: reason, ...who });
  redirectAnalystDenied(toRentabilidad, focusSku, reason, filters);
}

export function redirectAnalystSuccess(toRentabilidad: boolean, focusSku: string, filters: Filters) {
  if (toRentabilidad) redirect(rentabilidadRedirect({ marginSku: focusSku || undefined, lectura: "1" }));
  redirect(agentesRedirect({ q: filters.q, categoria: filters.categoria, sku: filters.sku, marginSku: focusSku || undefined, lectura: "1" }));
}
