import { createAdminSupabase } from "@/lib/supabase/admin";
import { mapRole, type RoleRow, type TeamRole } from "@/server/team-types";

export async function listTeamRoles(tenantId: string, opts?: { activeOnly?: boolean }): Promise<TeamRole[]> {
  const admin = createAdminSupabase();
  let query = admin
    .from("panel_roles")
    .select("id, key, label, description, permissions, is_system, active")
    .eq("tenant_id", tenantId)
    .order("is_system", { ascending: false })
    .order("label", { ascending: true });
  if (opts?.activeOnly) query = query.eq("active", true);

  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data as RoleRow[] | null)?.map(mapRole) ?? [];
}