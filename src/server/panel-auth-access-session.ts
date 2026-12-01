import { createAdminSupabase } from "@/lib/supabase/admin";
import { createServerSupabase } from "@/lib/supabase/server";
import { panelActorName, panelInitials } from "@/server/panel-auth-actor";
import { loadRolePermissions } from "@/server/panel-auth-access-roles";
import type { MembershipRow, PanelAccess, PanelRole } from "@/server/panel-auth-types";
import { getPilotTenantId } from "@/server/tenant";

/** Sesión Auth + membresía en un tenant. Sin membresía no hay acceso al panel. */
export async function getPanelAccess(): Promise<PanelAccess | null> {
  const supabase = await createServerSupabase();
  const { data: auth, error } = await supabase.auth.getUser();
  if (error || !auth.user) return null;

  let data: MembershipRow | null = null;
  {
    const withRoleId = await supabase
      .from("memberships")
      .select("role, role_id, tenant_id, tenants(id, name, slug)")
      .eq("user_id", auth.user.id)
      .order("created_at", { ascending: true })
      .limit(1)
      .maybeSingle();
    if (!withRoleId.error && withRoleId.data) {
      data = withRoleId.data as MembershipRow;
    } else {
      const legacy = await supabase
        .from("memberships")
        .select("role, tenant_id, tenants(id, name, slug)")
        .eq("user_id", auth.user.id)
        .order("created_at", { ascending: true })
        .limit(1)
        .maybeSingle();
      if (!legacy.error && legacy.data) {
        data = { ...(legacy.data as Omit<MembershipRow, "role_id">), role_id: null };
      }
    }

    if (!data) {
      try {
        const admin = createAdminSupabase();
        const adminRow = await admin
          .from("memberships")
          .select("role, role_id, tenant_id, tenants(id, name, slug)")
          .eq("user_id", auth.user.id)
          .order("created_at", { ascending: true })
          .limit(1)
          .maybeSingle();
        if (!adminRow.error && adminRow.data) {
          data = adminRow.data as MembershipRow;
        } else {
          const adminLegacy = await admin
            .from("memberships")
            .select("role, tenant_id, tenants(id, name, slug)")
            .eq("user_id", auth.user.id)
            .order("created_at", { ascending: true })
            .limit(1)
            .maybeSingle();
          if (!adminLegacy.error && adminLegacy.data) {
            data = { ...(adminLegacy.data as Omit<MembershipRow, "role_id">), role_id: null };
          }
        }
      } catch {
        /* sin service role / sin tablas */
      }
    }
    if (!data) return null;
  }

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