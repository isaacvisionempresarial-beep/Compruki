import type { createAdminSupabase } from "@/lib/supabase/admin";

export async function loadInviteRole(
  admin: ReturnType<typeof createAdminSupabase>,
  tenantId: string,
  roleId: string,
) {
  const { data: role, error } = await admin
    .from("panel_roles")
    .select("id, key, active")
    .eq("tenant_id", tenantId)
    .eq("id", roleId)
    .maybeSingle();
  if (error || !role || role.active === false) throw new Error("Rol no válido o inactivo.");
  return role;
}
