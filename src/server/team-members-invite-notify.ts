import { createClient } from "@supabase/supabase-js";
import { supabaseAnonKey, supabaseUrl } from "@/lib/supabase/env";
import { siteUrl } from "@/lib/site-url";

/** Aviso de acceso a quien ya tiene cuenta: envía magic link por el mailer de Supabase Auth. */
export async function notifyExistingTeamMember(email: string): Promise<{ emailed: boolean; detail: string }> {
  const redirectTo = siteUrl("/auth/callback?next=/panel");
  const client = createClient(supabaseUrl(), supabaseAnonKey(), { auth: { persistSession: false, autoRefreshToken: false } });
  const { error } = await client.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: false, emailRedirectTo: redirectTo },
  });
  if (error) return { emailed: false, detail: error.message };
  return { emailed: true, detail: "Enlace de acceso enviado." };
}