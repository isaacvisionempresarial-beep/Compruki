import { createServerSupabase } from "@/lib/supabase/server";
import { panelActorName, panelInitials } from "@/server/panel-auth-actor";
import { loadRolePermissions } from "@/server/panel-auth-access-roles";
import type { PanelAccess, PanelRole } from "@/server/panel-auth-types";
import { getPilotTenantId } from "@/server/tenant";
import { loadMembershipForUser } from "@/server/panel-auth-access-session-membership";

/** Sesión Auth + membresía en un tenant. Sin membresía no hay acceso al panel. */
export async function getPanelAccess(): Promise<PanelAccess | null> {
  const supabase = await createServerSupabase();
  const { data: auth, error } = await supabase.auth.getUser();
  if (error || !auth.user) return null;

  const data = await loadMembershipForUser(auth.user);
  if (!data) return null;

  const row = data;
  const tenant = Array.isArray(row.tenants) ? row.tenants[0] : row.tenants;
  if (!tenant?.id) return null;

  const roleInfo = await loadRolePermissions(tenant.id, row.role_id, row.role);
  const role: PanelRole = roleInfo.roleKey === "owner" ? "owner" : "operator";
  const actorName = panelActorName(auth.user);

  return {
    user: auth.user,
    tenantId: tenant.id,
    tenantName: tenant.name,
    tenantSlug: tenant.slug,
    role,
    roleId: roleInfo.roleId,
    roleKey: roleInfo.roleKey,
    roleLabel: roleInfo.roleLabel,
    permissions: roleInfo.permissions,
    actorName,
    email: auth.user.email ?? "",
    initials: panelInitials(actorName),
  };
}

export async function isPilotPanelMember(access: PanelAccess) {
  const pilotId = await getPilotTenantId();
  return access.tenantId === pilotId;
}
