"use server";
import { assertPermission } from "@/server/panel-auth";
import { runInviteTeamMember } from "@/server/team-actions-members-invite-run";
import type { TeamActionState } from "@/server/team-actions-types";
export { updateMemberRoleAction } from "@/server/team-actions-members-role";
export async function inviteTeamMemberAction(_state: TeamActionState, formData: FormData): Promise<TeamActionState> {
  const access = await assertPermission("users_manage");
  if (!access) return { error: "No tienes permiso para invitar usuarios.", ok: null, members: [], roles: [] };
  return runInviteTeamMember(access, formData);
}
