import { buildCrmContacts } from "@/lib/crm-contacts";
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
import { listTeamMembers } from "@/server/team";

export async function loadClientesPageData(access: { tenantId: string; user: { id: string } }) {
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

  return {
    openTasks,
    tableReady,
    pipelineReady,
    crmProReady,
    policy,
    accounts,
    boardBadges,
    contacts: buildCrmContacts(orders, openByPhone),
    assignees: members.map((member) => ({
      userId: member.userId,
      name: member.name || member.email,
    })),
  };
}
