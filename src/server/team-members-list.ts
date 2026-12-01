import { createAdminSupabase } from "@/lib/supabase/admin";
import type { TeamMember } from "@/server/team-types";
import { mapMembers } from "@/server/team-members-list-map";

export async function listTeamMembers(tenantId: string): Promise<TeamMember[]> {
  const admin = createAdminSupabase();
  const { data, error } = await admin
    .from("memberships")
    .select("id, user_id, role, role_id, created_at, invite_status, invited_email, invited_at")
    .eq("tenant_id", tenantId)
    .order("created_at", { ascending: true });
  if (error) {
    // Sin columnas 021: select legacy
    const legacy = await admin
      .from("memberships")
      .select("id, user_id, role, role_id, created_at")
      .eq("tenant_id", tenantId)
      .order("created_at", { ascending: true });
    if (legacy.error) throw new Error(legacy.error.message);
    return mapMembers(tenantId, legacy.data ?? [], true);
  }

  return mapMembers(tenantId, data ?? [], false);
}
