import { panelActorName, panelInitials } from "@/server/panel-auth-actor";
import type { loadRolePermissions } from "@/server/panel-auth-access-roles";
import type { PanelAccess, PanelRole } from "@/server/panel-auth-types";

type RoleInfo = Awaited<ReturnType<typeof loadRolePermissions>>;

export function buildPanelAccess(user: PanelAccess["user"], tenant: { id: string; name: string; slug: string }, roleInfo: RoleInfo): PanelAccess {
  const role: PanelRole = roleInfo.roleKey === "owner" ? "owner" : "operator";
  const actorName = panelActorName(user);
  return {
    user, tenantId: tenant.id, tenantName: tenant.name, tenantSlug: tenant.slug,
    role, roleId: roleInfo.roleId, roleKey: roleInfo.roleKey, roleLabel: roleInfo.roleLabel,
    permissions: roleInfo.permissions, actorName,
    email: user.email ?? "", initials: panelInitials(actorName),
  };
}
