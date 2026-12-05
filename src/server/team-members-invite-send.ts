import { createAdminSupabase } from "@/lib/supabase/admin";
import { insertTeamMembership } from "@/server/team-members-invite-send-auth";
import { loadInviteRole } from "@/server/team-members-invite-send-role";
import { resolveInviteUser } from "@/server/team-members-invite-send-user";
import { normalizeInvitePassword, setAuthUserPassword } from "@/server/team-members-invite-password";

export async function inviteTeamMember(
  tenantId: string,
  input: { email: string; roleId: string; password: string },
): Promise<{ created: boolean; membershipId: string; userId: string; email: string; password: string }> {
  const email = input.email.trim().toLowerCase();
  if (!email.includes("@")) throw new Error("Correo inválido.");
  const password = normalizeInvitePassword(input.password);
  const admin = createAdminSupabase();
  const role = await loadInviteRole(admin, tenantId, input.roleId);
  const { userId, created } = await resolveInviteUser(admin, tenantId, email, password);
  if (!created) await setAuthUserPassword(admin, userId, password);
  const mirrorRole = role.key === "owner" ? "owner" : "operator";
  const membership = await insertTeamMembership({
    tenantId,
    userId,
    roleId: role.id,
    email,
    mirrorRole,
    inviteStatus: "active",
  });
  return { created, membershipId: membership.id, userId, email, password };
}