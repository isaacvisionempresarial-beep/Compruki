import type { User } from "@supabase/supabase-js";
import {
  normalizePermissions,
  permissionsForRoleKey,
  roleKeyFromLegacy,
  type PanelPermissions,
} from "@/lib/panel-permissions";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { createServerSupabase } from "@/lib/supabase/server";
import { panelActorName, panelInitials } from "@/server/panel-auth-actor";
import type { MembershipRow, PanelAccess, PanelRole } from "@/server/panel-auth-types";
import { getPilotTenantId } from "@/server/tenant";

export async function getPanelUser(): Promise<User | null> {
  const supabase = await createServerSupabase();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;
  return data.user;
}

async function loadRolePermissions(
  tenantId: string,
  roleId: string | null,
  legacyRole: string,
): Promise<{ roleId: string | null; roleKey: string; roleLabel: string; permissions: PanelPermissions }> {
  const legacyKey = roleKeyFromLegacy(legacyRole);
  const fallback = {
    roleId,
    roleKey: legacyKey,
    roleLabel: legacyKey === "owner" ? "Propietario" : "Operador",
    permissions: permissionsForRoleKey(legacyKey),
  };

  try {
    const admin = createAdminSupabase();
    if (roleId) {
      const { data } = await admin
        .from("panel_roles")
        .select("id, key, label, permissions, active")
        .eq("id", roleId)
        .eq("tenant_id", tenantId)
        .maybeSingle();
      if (data?.active !== false && data?.key) {
        return {
          roleId: String(data.id),
          roleKey: String(data.key),
          roleLabel: String(data.label || data.key),
          permissions: normalizePermissions(data.permissions),
        };
      }
    }

    const { data: byKey } = await admin
      .from("panel_roles")
      .select("id, key, label, permissions, active")
      .eq("tenant_id", tenantId)
      .eq("key", legacyKey)
      .maybeSingle();
    if (byKey?.id) {
      return {
        roleId: String(byKey.id),
        roleKey: String(byKey.key),
        roleLabel: String(byKey.label || byKey.key),
        permissions: normalizePermissions(byKey.permissions),
      };
    }
  } catch {
    /* tablas 019 aún no aplicadas */
  }

  return fallback;
}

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