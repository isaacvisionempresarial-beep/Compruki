import {
  normalizePermissions,
  type PanelPermissions,
} from "@/lib/panel-permissions";
import { createAdminSupabase } from "@/lib/supabase/admin";

export async function loadRoleFromPanelRoles(
  tenantId: string,
  roleId: string | null,
  legacyKey: string,
): Promise<{ roleId: string; roleKey: string; roleLabel: string; permissions: PanelPermissions } | null> {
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
  return null;
}
