import {
  emptyPermissions,
  normalizePermissions,
  type PanelPermissions,
} from "@/lib/panel-permissions";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { mapRole, type RoleRow } from "@/server/team-types";
import { slugifyRoleKey } from "@/server/team-roles-create-slug";

export async function createTeamRole(
  tenantId: string,
  input: { label: string; description?: string; permissions?: Partial<PanelPermissions> },
) {
  const label = input.label.trim();
  if (label.length < 2) throw new Error("El nombre del rol es muy corto.");
  const permissions = { ...emptyPermissions(false), ...normalizePermissions(input.permissions ?? {}) };
  const admin = createAdminSupabase();
  let key = slugifyRoleKey(label);
  for (let i = 0; i < 5; i += 1) {
    const candidate = i === 0 ? key : `${key}_${i + 1}`;
    const { data, error } = await admin
      .from("panel_roles")
      .insert({
        tenant_id: tenantId,
        key: candidate,
        label,
        description: (input.description ?? "").trim().slice(0, 240),
        permissions,
        is_system: false,
        active: true,
        updated_at: new Date().toISOString(),
      })
      .select("id, key, label, description, permissions, is_system, active")
      .maybeSingle();
    if (!error && data) return mapRole(data as RoleRow);
    if (!error || !/duplicate|unique/i.test(error.message)) {
      throw new Error(error?.message || "No se pudo crear el rol.");
    }
  }
  throw new Error("No se pudo crear el rol: clave duplicada.");
}
