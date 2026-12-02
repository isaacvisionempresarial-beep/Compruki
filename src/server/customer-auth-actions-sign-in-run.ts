import { createServerSupabase } from "@/lib/supabase/server";
import { ensureCustomerProfile, userHasPanelMembership } from "@/server/customer-auth";
import { AUTH_BURST_ERROR, authAllowed, safeNext } from "@/server/customer-auth-actions-shared";

export async function runCustomerSignIn(email: string, password: string, nextRaw: string): Promise<{ error: string } | { redirectTo: string }> {
  if (!email || !password) return { error: "Escribe el correo y la contraseña." };
  if (!(await authAllowed(email))) return { error: AUTH_BURST_ERROR };
  const { data, error } = await (await createServerSupabase()).auth.signInWithPassword({ email, password });
  if (error || !data.user) return { error: "Correo o contraseña incorrectos." };
  if (await userHasPanelMembership(data.user.id)) return { redirectTo: "/panel" };
  await ensureCustomerProfile(data.user);
  return { redirectTo: safeNext(nextRaw) };
}
