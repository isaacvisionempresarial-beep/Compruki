import { normalizePermissions } from "@/lib/panel-permissions";
import { createAdminSupabase } from "@/lib/supabase/admin";

type RoleRow = { id: unknown; key: unknown; label: unknown; permissions: unknown };

const toRole = (row: RoleRow) => ({ roleId: String(row.id), roleKey: String(row.key),
  roleLabel: String(row.label || row.key), permissions: normalizePermissions(row.permissions) });

export async function loadRoleFromPanelRoles(tenantId: string, roleId: string | null, legacyKey: string): Promise<ReturnType<typeof toRole> | null> {
  const select = () => createAdminSupabase().from("panel_roles").select("id, key, label, permissions, active").eq("tenant_id", tenantId);
  if (roleId) { const { data } = await select().eq("id", roleId).maybeSingle(); if (data?.active !== false && data?.key) return toRole(data); }

  const { data: byKey } = await select().eq("key", legacyKey).maybeSingle();
  return byKey?.id ? toRole(byKey) : null;
}
