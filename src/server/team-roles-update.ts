import {
  normalizePermissions,
  type PanelPermissions,
} from "@/lib/panel-permissions";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { mapRole, type RoleRow } from "@/server/team-types";

export async function updateTeamRole(
  tenantId: string,
  roleId: string,
  input: {
    label?: string;
    description?: string;
    permissions?: Partial<PanelPermissions>;
    active?: boolean;
  },
) {
  const admin = createAdminSupabase();
  const { data: current, error: readError } = await admin
    .from("panel_roles")
    .select("id, key, label, description, permissions, is_system, active")
    .eq("tenant_id", tenantId)
    .eq("id", roleId)
    .maybeSingle();
  if (readError || !current) throw new Error("Rol no encontrado.");

  const nextPermissions = input.permissions
    ? normalizePermissions({ ...normalizePermissions(current.permissions), ...input.permissions })
    : normalizePermissions(current.permissions);

  if (current.key === "owner") {
    nextPermissions.users_manage = true;
    nextPermissions.store_settings = true;
  }

  const patch: Record<string, unknown> = {
    updated_at: new Date().toISOString(),
    permissions: nextPermissions,
  };
  if (input.label !== undefined) {
    const label = input.label.trim();
    if (label.length < 2) throw new Error("El nombre del rol es muy corto.");
    patch.label = label;
  }
  if (input.description !== undefined) {
    patch.description = input.description.trim().slice(0, 240);
  }
  if (input.active !== undefined) {
    if (current.key === "owner" && input.active === false) {
      throw new Error("No puedes desactivar el rol Propietario.");
    }
    patch.active = input.active;
  }

  const { data, error } = await admin
    .from("panel_roles")
    .update(patch)
    .eq("tenant_id", tenantId)
    .eq("id", roleId)
    .select("id, key, label, description, permissions, is_system, active")
    .maybeSingle();
  if (error || !data) throw new Error(error?.message || "No se pudo actualizar el rol.");
  return mapRole(data as RoleRow);
}
