import type { PanelPermissions } from "@/lib/panel-permissions";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { mapRole, type RoleRow } from "@/server/team-types";
import { buildTeamRolePatch } from "@/server/team-roles-update-patch";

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

  const patch = buildTeamRolePatch(current, input);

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
