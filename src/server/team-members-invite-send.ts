import { createAdminSupabase } from "@/lib/supabase/admin";
import { insertTeamMembership } from "@/server/team-members-invite-send-auth";
import { loadInviteRole } from "@/server/team-members-invite-send-role";
import { resolveInviteUser } from "@/server/team-members-invite-send-user";

export async function inviteTeamMember(tenantId: string, input: { email: string; roleId: string }): Promise<{ invited: boolean; membershipId: string; userId: string }> {
  const email = input.email.trim().toLowerCase();
  if (!email.includes("@")) throw new Error("Correo inválido.");

  const admin = createAdminSupabase();
  const role = await loadInviteRole(admin, tenantId, input.roleId);
  const { userId, invited } = await resolveInviteUser(admin, tenantId, email);

  const mirrorRole = role.key === "owner" ? "owner" : "operator";
  const membership = await insertTeamMembership({ tenantId, userId, roleId: role.id, email, mirrorRole, inviteStatus: invited ? "pending" : "active" });
  return { invited, membershipId: membership.id, userId };
}
