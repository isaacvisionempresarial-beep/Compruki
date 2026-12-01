import { createAdminSupabase } from "@/lib/supabase/admin";
import { resolveInviteStatus } from "@/server/team-members-list-invite";
import { buildTeamMember } from "@/server/team-members-list-member";
import { listTeamRoles } from "@/server/team-roles";
import type { TeamMember } from "@/server/team-types";

export async function mapMembers(
  tenantId: string, rows: Array<Record<string, unknown>>, legacy: boolean,
): Promise<TeamMember[]> {
  const admin = createAdminSupabase();
  const roles = await listTeamRoles(tenantId);
  const roleById = new Map(roles.map((role) => [role.id, role]));
  const roleByKey = new Map(roles.map((role) => [role.key, role]));

  const members: TeamMember[] = [];
  for (const row of rows) {
    const { data: userData } = await admin.auth.admin.getUserById(String(row.user_id));
    const user = userData.user;
    const role =
      (row.role_id ? roleById.get(String(row.role_id)) : null) ||
      roleByKey.get(row.role === "owner" ? "owner" : "operator") ||
      null;
    const inviteStatus = await resolveInviteStatus(admin, row, legacy, user);
    members.push(buildTeamMember(row, user, role, inviteStatus));
  }
  return members;
}
