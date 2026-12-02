import { createAdminSupabase } from "@/lib/supabase/admin";
import { markInvitePending } from "@/server/team-members-invite-resend-mark";
import { sendTeamInviteEmail } from "@/server/team-members-invite-resend-send";
export async function resendTeamInvite(tenantId: string, membershipId: string) {
  const admin = createAdminSupabase();
  const { data: membership, error } = await admin.from("memberships").select("id, user_id, invited_email").eq("tenant_id", tenantId).eq("id", membershipId).maybeSingle();
  if (error || !membership) throw new Error("Miembro no encontrado.");
  const { data: userData } = await admin.auth.admin.getUserById(String(membership.user_id)), email = (userData.user?.email || String(membership.invited_email || "")).trim().toLowerCase();
  if (!email.includes("@")) throw new Error("No hay correo para reenviar la invitación.");
  await sendTeamInviteEmail(admin, email);
  await markInvitePending(admin, membershipId, email);
  return { email };
}
