"use server";
import { assertPermission } from "@/server/panel-auth";
import { resendInviteState } from "@/server/team-actions-members-access-resend";
import type { TeamActionState } from "@/server/team-actions-types";
export { removeMemberAction } from "@/server/team-actions-members-access-remove";
export async function resendInviteAction(_state: TeamActionState, formData: FormData): Promise<TeamActionState> {
  const access = await assertPermission("users_manage");
  if (!access) return { error: "No tienes permiso para reenviar invitaciones.", ok: null, members: [], roles: [] };
  return resendInviteState(access.tenantId, String(formData.get("membershipId") || ""));
}
