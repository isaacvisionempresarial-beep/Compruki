import { AUTH_BURST_ERROR } from "@/lib/public-limits";
import { createServerSupabase } from "@/lib/supabase/server";
import { authAttemptAllowed } from "@/server/auth-rate";
import { signInErrorMessage } from "@/server/auth-sign-error";

/** Valida y abre sesión; devuelve el mensaje de error o null si entró. */
export async function signInError(email: string, password: string): Promise<string | null> {
  if (!email || !password) return "Escribe el correo y la contraseña.";
  if (!(await authAttemptAllowed(email))) return AUTH_BURST_ERROR;
  const { error } = await (await createServerSupabase()).auth.signInWithPassword({ email, password });
  return error ? signInErrorMessage(error.message) : null;
}
