import type { Metadata } from "next";
import {
  clientesBoardBadges,
  clientesBoardFilter,
  clientesFlash,
  type ClientesSearchParams,
} from "@/components/panel/clientes-page-params";
import { CustomersScreen } from "@/components/panel/customers-screen";
import { buildCrmContacts } from "@/lib/crm-contacts";
import { getFollowupPriorityPreview } from "@/server/agent-followup-priority";
import { evaluateAgentPolicy } from "@/server/agent-policy";
import { listRegisteredStoreAccounts } from "@/server/customer-auth";
import {
  countOpenFollowupOps,
  countOpenFollowupsByPhone,
  listOpenFollowups,
  probeFollowupCrmPro,
  probeFollowupPipeline,
  probeFollowupsTable,
} from "@/server/followups";
import { listOrders } from "@/server/order-store";
import { hasPermission, requirePanelAccess } from "@/server/panel-auth";
import { listTeamMembers } from "@/server/team";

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
  const initialBoardFilter = clientesBoardFilter(params.f);

  const [orders, openTasks, openByPhone, tableReady, pipelineReady, crmProReady, policy, accounts, members, boardBadges] =
    await Promise.all([
      listOrders(),
      listOpenFollowups(400),
      countOpenFollowupsByPhone(),
      probeFollowupsTable(),
      probeFollowupPipeline(),
      probeFollowupCrmPro(),
      evaluateAgentPolicy("AG-07"),
      listRegisteredStoreAccounts(),
      listTeamMembers(access.tenantId).catch(() => []),
      countOpenFollowupOps(access.user.id).catch(() => null),
    ]);

  const contacts = buildCrmContacts(orders, openByPhone);
  const priority = params.prioridad === "1" ? getFollowupPriorityPreview() : null;

  return (
    <CustomersScreen
      accounts={accounts}
      contacts={contacts}
      openTasks={openTasks}
      assignees={members.map((member) => ({
        userId: member.userId,
        name: member.name || member.email,
      }))}
      actorUserId={access.user.id}
      initialBoardFilter={initialBoardFilter}
      tableReady={tableReady}
      pipelineReady={pipelineReady}
      crmProReady={crmProReady}
      priority={priority}
      ag07Enabled={policy.ok}
      flash={clientesFlash(params)}
      error={params.error?.trim() || null}
      policyError={params.agente === "AG-07" ? params.agenteError?.trim() || null : null}
      canOpenInbox={hasPermission(access, "whatsapp_manage")}
      boardBadges={clientesBoardBadges(boardBadges)}
    />
  );
}
