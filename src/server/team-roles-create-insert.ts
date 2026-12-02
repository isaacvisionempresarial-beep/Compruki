import { createAdminSupabase } from "@/lib/supabase/admin";
import type { PanelPermissions } from "@/lib/panel-permissions";
import { mapRole, type RoleRow } from "@/server/team-types";
import { slugifyRoleKey } from "@/server/team-roles-create-slug";
export async function insertTeamRoleUnique(tenantId: string, label: string, description: string, permissions: PanelPermissions) {
  const admin = createAdminSupabase(), key = slugifyRoleKey(label);
  for (let i = 0; i < 5; i += 1) {
    const { data, error } = await admin.from("panel_roles").insert({ tenant_id: tenantId, key: i === 0 ? key : `${key}_${i + 1}`, label, permissions, is_system: false, active: true, description, updated_at: new Date().toISOString() })
      .select("id, key, label, description, permissions, is_system, active").maybeSingle();
    if (!error && data) return mapRole(data as RoleRow);
    if (!error || !/duplicate|unique/i.test(error.message)) throw new Error(error?.message || "No se pudo crear el rol.");
  }
  throw new Error("No se pudo crear el rol: clave duplicada.");
}
