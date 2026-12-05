import { createAdminSupabase } from "@/lib/supabase/admin";
import { normalizeInvitePassword, setAuthUserPassword } from "@/server/team-members-invite-password";

export async function setTeamMemberPassword(tenantId: string, membershipId: string, passwordRaw: string) {
  const password = normalizeInvitePassword(passwordRaw);
  const admin = createAdminSupabase();
  const { data: membership, error } = await admin
    .from("memberships")
    .select("id, user_id, invited_email")
    .eq("tenant_id", tenantId)
    .eq("id", membershipId)
    .maybeSingle();
  if (error || !membership) throw new Error("Miembro no encontrado.");
  await setAuthUserPassword(admin, String(membership.user_id), password);
  const { data: userData } = await admin.auth.admin.getUserById(String(membership.user_id));
  const email = (userData.user?.email || String(membership.invited_email || "")).trim().toLowerCase();
  return { email, password };
}