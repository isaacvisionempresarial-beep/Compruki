import type { createAdminSupabase } from "@/lib/supabase/admin";
import { siteUrl } from "@/lib/site-url";
import { findAuthUserIdByEmail } from "@/server/team-members-invite-send-auth";

export async function resolveInviteUser(admin: ReturnType<typeof createAdminSupabase>, tenantId: string, email: string): Promise<{ userId: string; invited: boolean }> {
  const existingUserId = await findAuthUserIdByEmail(email);
  if (existingUserId) {
    const { data: existing } = await admin.from("memberships").select("id").eq("tenant_id", tenantId).eq("user_id", existingUserId).maybeSingle();
    if (existing?.id) throw new Error("Ese correo ya tiene acceso al panel.");
    return { userId: existingUserId, invited: false };
  }
  const { data, error } = await admin.auth.admin.inviteUserByEmail(email, { redirectTo: siteUrl("/auth/callback?next=/panel") });
  if (error || !data.user) throw new Error(error?.message || "No se pudo enviar la invitación.");
  return { userId: data.user.id, invited: true };
}
