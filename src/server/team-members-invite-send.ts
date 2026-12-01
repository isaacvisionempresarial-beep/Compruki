import { createAdminSupabase } from "@/lib/supabase/admin";
import { siteUrl } from "@/lib/site-url";
import {
  findAuthUserIdByEmail,
  insertTeamMembership,
} from "@/server/team-members-invite-send-auth";

export async function inviteTeamMember(
  tenantId: string,
  input: { email: string; roleId: string },
): Promise<{ invited: boolean; membershipId: string; userId: string }> {
  const email = input.email.trim().toLowerCase();
  if (!email.includes("@")) throw new Error("Correo inválido.");

  const admin = createAdminSupabase();
  const { data: role, error: roleError } = await admin
    .from("panel_roles")
    .select("id, key, active")
    .eq("tenant_id", tenantId)
    .eq("id", input.roleId)
    .maybeSingle();
  if (roleError || !role || role.active === false) throw new Error("Rol no válido o inactivo.");

  let userId = await findAuthUserIdByEmail(email);
  let invited = false;

  if (userId) {
    const { data: existing } = await admin
      .from("memberships")
      .select("id")
      .eq("tenant_id", tenantId)
      .eq("user_id", userId)
      .maybeSingle();
    if (existing?.id) throw new Error("Ese correo ya tiene acceso al panel.");
  } else {
    const { data, error } = await admin.auth.admin.inviteUserByEmail(email, {
      redirectTo: siteUrl("/auth/callback?next=/panel"),
    });
    if (error || !data.user) throw new Error(error?.message || "No se pudo enviar la invitación.");
    userId = data.user.id;
    invited = true;
  }

  const membership = await insertTeamMembership({
    tenantId,
    userId,
    roleId: role.id,
    mirrorRole: role.key === "owner" ? "owner" : "operator",
    inviteStatus: invited ? "pending" : "active",
    email,
  });

  return { invited, membershipId: membership.id, userId };
}
