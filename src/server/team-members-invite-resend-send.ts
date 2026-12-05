import { siteUrl } from "@/lib/site-url";
import type { createAdminSupabase } from "@/lib/supabase/admin";
import { notifyExistingTeamMember } from "@/server/team-members-invite-notify";

export async function sendTeamInviteEmail(admin: ReturnType<typeof createAdminSupabase>, email: string) {
  const redirectTo = siteUrl("/auth/callback?next=/panel");
  const { error: inviteError } = await admin.auth.admin.inviteUserByEmail(email, { redirectTo });
  if (!inviteError) return;
  const exists = /already|registered|exists/i.test(inviteError.message);
  if (!exists) throw new Error(inviteError.message);
  const notified = await notifyExistingTeamMember(email);
  if (!notified.emailed) {
    throw new Error(`La cuenta ya existe. Pídele que entre en ${siteUrl("/ingresar")} con Google o correo. (${notified.detail})`);
  }
}