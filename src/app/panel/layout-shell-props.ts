import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { loadPanelNav } from "@/app/panel/layout-nav";
import { emptyPermissions, normalizePermissions } from "@/lib/panel-permissions";
import { menuPermissionForPath } from "@/lib/panel-menu-routes";
import { firstAllowedPanelPath } from "@/server/panel-menu-home";
import { hasPermission, requirePanelAccess } from "@/server/panel-auth";

export async function loadPanelShellProps() {
  const access = await requirePanelAccess();
  const permissions = access.roleKey === "owner" ? emptyPermissions(true) : normalizePermissions(access.permissions);
  const pathname = (await headers()).get("x-pathname") || "/panel";
  const needed = menuPermissionForPath(pathname);
  if (needed && !hasPermission(access, needed)) {
    redirect(firstAllowedPanelPath(permissions, access.roleKey === "owner"));
  }
  const canWa = hasPermission(access, "whatsapp_manage");
  const { crmOverdue, navInbox } = await loadPanelNav(access.tenantId, access.user.id, canWa);
  return {
    storeName: access.tenantName,
    actorName: access.actorName,
    roleLabel: access.roleLabel,
    initials: access.initials,
    permissions,
    canManageUsers: hasPermission(access, "users_manage"),
    canOpenInbox: canWa,
    inboxBadge: navInbox.badge,
    inboxHref: navInbox.href,
    crmOverdue,
  };
}