import type { Metadata } from "next";
import {
  clientesBoardBadges,
  clientesBoardFilter,
  clientesFlash,
  type ClientesSearchParams,
} from "@/components/panel/clientes-page-params";
import { CustomersScreen } from "@/components/panel/customers-screen";
import { getFollowupPriorityPreview } from "@/server/agent-followup-priority";
import { hasPermission, requirePanelAccess } from "@/server/panel-auth";
import { loadClientesPageData } from "@/app/panel/clientes/clientes-page-load";

export const metadata: Metadata = {
  title: "Clientes",
  description: "CRM con pipeline Lead → Postventa, cuentas de tienda e Inbox WhatsApp.",
};

export const dynamic = "force-dynamic";

export default async function ClientesPage({
  searchParams,
}: {
  searchParams: Promise<ClientesSearchParams>;
}) {
  const params = await searchParams;
  const access = await requirePanelAccess();
  const data = await loadClientesPageData(access);
  const priority = params.prioridad === "1" ? getFollowupPriorityPreview() : null;

  return (
    <CustomersScreen
      accounts={data.accounts}
      contacts={data.contacts}
      openTasks={data.openTasks}
      assignees={data.assignees}
      actorUserId={access.user.id}
      initialBoardFilter={clientesBoardFilter(params.f)}
      tableReady={data.tableReady}
      pipelineReady={data.pipelineReady}
      crmProReady={data.crmProReady}
      priority={priority}
      ag07Enabled={data.policy.ok}
      flash={clientesFlash(params)}
      error={params.error?.trim() || null}
      policyError={params.agente === "AG-07" ? params.agenteError?.trim() || null : null}
      canOpenInbox={hasPermission(access, "whatsapp_manage")}
      boardBadges={clientesBoardBadges(data.boardBadges)}
    />
  );
}
