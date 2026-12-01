import { siteUrl } from "@/lib/site-url";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { markInvitePending } from "@/server/team-members-invite-resend-mark";

export async function resendTeamInvite(tenantId: string, membershipId: string) {
  const admin = createAdminSupabase();
  const { data: membership, error } = await admin
    .from("memberships")
    .select("id, user_id, invited_email")
    .eq("tenant_id", tenantId)
    .eq("id", membershipId)
    .maybeSingle();
  if (error || !membership) throw new Error("Miembro no encontrado.");

  const { data: userData } = await admin.auth.admin.getUserById(String(membership.user_id));
  const email = (userData.user?.email || String(membership.invited_email || "")).trim().toLowerCase();
  if (!email.includes("@")) throw new Error("No hay correo para reenviar la invitación.");

  const { error: inviteError } = await admin.auth.admin.inviteUserByEmail(email, {
    redirectTo: siteUrl("/auth/callback?next=/panel"),
  });
  if (inviteError) {
    const { error: linkError } = await admin.auth.admin.generateLink({
      type: "magiclink",
      email,
      options: { redirectTo: siteUrl("/auth/callback?next=/panel") },
    });
    if (linkError) {
      throw new Error(
        inviteError.message.includes("already") || inviteError.message.includes("registered")
          ? `La cuenta ya existe. Pídele que entre en ${siteUrl("/ingresar")}. (${linkError.message})`
          : inviteError.message,
      );
    }
  }

  await markInvitePending(admin, membershipId, email);

  return { email };
}