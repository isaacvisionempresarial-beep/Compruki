import { bogotaNow } from "@/lib/catalog";
import { loadPanelSources } from "@/app/panel/page-load-sources";
import { buildPanelPendingSummary } from "@/app/panel/page-pending";
/** Datos del resumen del panel, con los nombres de props de `Dashboard`. */
export async function loadPanelPageData(access: { actorName: string; tenantId: string; user: { id: string } }) {
  const { pendingApprovals, ...sources } = await loadPanelSources(access);
  const pendingSummary = buildPanelPendingSummary(pendingApprovals);
  return {
    ...sources,
    today: bogotaNow().slice(0, 10), greetingName: access.actorName.split(/\s+/)[0] || access.actorName,
    agentPendingCount: pendingSummary.total, agentPendingSummary: pendingSummary,
  };
}
