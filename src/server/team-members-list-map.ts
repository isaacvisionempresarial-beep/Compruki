import { createAdminSupabase } from "@/lib/supabase/admin";
import { resolveInviteStatus } from "@/server/team-members-list-invite";
import { buildTeamMember } from "@/server/team-members-list-member";
import { memberRolePicker } from "@/server/team-members-list-roles";
import { listTeamRoles } from "@/server/team-roles";
import type { TeamMember } from "@/server/team-types";
export async function mapMembers(tenantId: string, rows: Array<Record<string, unknown>>, legacy: boolean): Promise<TeamMember[]> {
  const admin = createAdminSupabase(), pickRole = memberRolePicker(await listTeamRoles(tenantId)); const members: TeamMember[] = [];
  for (const row of rows) {
    const { data: userData } = await admin.auth.admin.getUserById(String(row.user_id)); const user = userData.user;
    members.push(buildTeamMember(row, user, pickRole(row), await resolveInviteStatus(admin, row, legacy, user)));
  }
  return members;
}
