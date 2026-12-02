import { loadPanelNav } from "@/app/panel/layout-nav";
import { hasPermission, requirePanelAccess } from "@/server/panel-auth";
export async function loadPanelShellProps() {
  const access = await requirePanelAccess();
  const canWa = hasPermission(access, "whatsapp_manage");
  const { crmOverdue, navInbox } = await loadPanelNav(access.tenantId, access.user.id, canWa);
  return {
    storeName: access.tenantName, actorName: access.actorName, roleLabel: access.roleLabel, initials: access.initials,
    canManageUsers: hasPermission(access, "users_manage"), canOpenInbox: canWa,
    inboxBadge: navInbox.badge, inboxHref: navInbox.href, crmOverdue,
  };
}
