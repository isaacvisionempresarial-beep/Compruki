import { normalizePermissions, type PanelPermissions } from "@/lib/panel-permissions";
import { createAdminSupabase } from "@/lib/supabase/admin";

type RoleRow = { id: unknown; key: unknown; label: unknown; permissions: unknown };

const toRole = (row: RoleRow) => ({
  roleId: String(row.id), roleKey: String(row.key),
  roleLabel: String(row.label || row.key), permissions: normalizePermissions(row.permissions),
});

export async function loadRoleFromPanelRoles(
  tenantId: string, roleId: string | null, legacyKey: string,
): Promise<{ roleId: string; roleKey: string; roleLabel: string; permissions: PanelPermissions } | null> {
  const admin = createAdminSupabase();
  if (roleId) {
    const { data } = await admin
      .from("panel_roles").select("id, key, label, permissions, active")
      .eq("id", roleId).eq("tenant_id", tenantId).maybeSingle();
    if (data?.active !== false && data?.key) return toRole(data);
  }

  const { data: byKey } = await admin
    .from("panel_roles").select("id, key, label, permissions, active")
    .eq("tenant_id", tenantId).eq("key", legacyKey).maybeSingle();
  return byKey?.id ? toRole(byKey) : null;
}
