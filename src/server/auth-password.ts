"use server";

import { AUTH_BURST_ERROR } from "@/lib/public-limits";
import { createServerSupabase } from "@/lib/supabase/server";
import { authAttemptAllowed } from "@/server/auth-rate";
import type { RecoverState } from "@/server/auth-types";

export { updatePassword } from "@/server/auth-password-update";

/** Envía correo de recuperación si el usuario existe en Supabase Auth. */
export async function requestPasswordReset(_state: RecoverState, formData: FormData): Promise<RecoverState> {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  if (!email) {
    return { error: "Escribe el correo de tu comercio.", sent: false };
  }

  if (!(await authAttemptAllowed(email))) {
    return { error: AUTH_BURST_ERROR, sent: false };
  }

  const supabase = await createServerSupabase();
  const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3010";
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/auth/callback?next=${encodeURIComponent("/ingresar?modo=nueva-clave")}`,
  });

  if (error) {
    return { error: "No se pudo enviar el correo. Revisa el correo o la configuración de Auth.", sent: false };
  }

  return { error: null, sent: true };
}
