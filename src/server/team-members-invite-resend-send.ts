import { siteUrl } from "@/lib/site-url";
import type { createAdminSupabase } from "@/lib/supabase/admin";
export async function sendTeamInviteEmail(admin: ReturnType<typeof createAdminSupabase>, email: string) {
  const redirectTo = siteUrl("/auth/callback?next=/panel");
  const { error: inviteError } = await admin.auth.admin.inviteUserByEmail(email, { redirectTo });
  if (inviteError) {
    const { error: linkError } = await admin.auth.admin.generateLink({ type: "magiclink", email, options: { redirectTo } });
    const exists = inviteError.message.includes("already") || inviteError.message.includes("registered");
    if (linkError) throw new Error(exists ? `La cuenta ya existe. Pídele que entre en ${siteUrl("/ingresar")}. (${linkError.message})` : inviteError.message);
  }
}
