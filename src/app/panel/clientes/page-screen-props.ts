import { clientesBoardBadges, clientesBoardFilter, clientesFlash, type ClientesSearchParams } from "@/components/panel/clientes-page-params";
import { getFollowupPriorityPreview } from "@/server/agent-followup-priority";
import { hasPermission, type requirePanelAccess } from "@/server/panel-auth";
import type { loadClientesPageData } from "@/app/panel/clientes/clientes-page-load";

type Access = Awaited<ReturnType<typeof requirePanelAccess>>;
type Data = Awaited<ReturnType<typeof loadClientesPageData>>;

export function buildClientesScreenProps(params: ClientesSearchParams, access: Access, data: Data) {
  return {
    accounts: data.accounts, contacts: data.contacts, openTasks: data.openTasks, assignees: data.assignees,
    actorUserId: access.user.id, initialBoardFilter: clientesBoardFilter(params.f), ag07Enabled: data.policy.ok,
    tableReady: data.tableReady, pipelineReady: data.pipelineReady, crmProReady: data.crmProReady,
    priority: params.prioridad === "1" ? getFollowupPriorityPreview() : null, flash: clientesFlash(params),
    error: params.error?.trim() || null, policyError: params.agente === "AG-07" ? params.agenteError?.trim() || null : null,
    canOpenInbox: hasPermission(access, "whatsapp_manage"), boardBadges: clientesBoardBadges(data.boardBadges),
  };
}
