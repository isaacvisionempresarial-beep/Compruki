import { createServerSupabase } from "@/lib/supabase/server";
import { loadRolePermissions } from "@/server/panel-auth-access-roles";
import type { PanelAccess } from "@/server/panel-auth-types";
import { getPilotTenantId } from "@/server/tenant";
import { buildPanelAccess } from "@/server/panel-auth-access-session-build";
import { loadMembershipForUser } from "@/server/panel-auth-access-session-membership";

/** Sesión Auth + membresía en un tenant. Sin membresía no hay acceso al panel. */
export async function getPanelAccess(): Promise<PanelAccess | null> {
  const supabase = await createServerSupabase();
  const { data: auth, error } = await supabase.auth.getUser();
  if (error || !auth.user) return null;
  const row = await loadMembershipForUser(auth.user);
  if (!row) return null;
  const tenant = Array.isArray(row.tenants) ? row.tenants[0] : row.tenants;
  if (!tenant?.id) return null;
  const roleInfo = await loadRolePermissions(tenant.id, row.role_id, row.role);
  return buildPanelAccess(auth.user, tenant, roleInfo);
}

export async function isPilotPanelMember(access: PanelAccess) {
  const pilotId = await getPilotTenantId();
  return access.tenantId === pilotId;
}
