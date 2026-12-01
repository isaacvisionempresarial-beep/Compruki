"use server";
import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";
import { ensureCustomerProfile, userHasPanelMembership } from "@/server/customer-auth";
import type { CustomerAuthState } from "@/server/customer-auth-actions-types";
import { AUTH_BURST_ERROR, authAllowed, safeNext } from "@/server/customer-auth-actions-shared";
export async function customerSignInAction(_state: CustomerAuthState, formData: FormData): Promise<CustomerAuthState> {
  const text = (key: string) => String(formData.get(key) ?? "");
  const email = text("email").trim().toLowerCase(), password = text("password"), next = safeNext(text("next"));
  if (!email || !password) return { error: "Escribe el correo y la contraseña.", message: null };
  if (!(await authAllowed(email))) return { error: AUTH_BURST_ERROR, message: null };
  const { data, error } = await (await createServerSupabase()).auth.signInWithPassword({ email, password });
  if (error || !data.user) return { error: "Correo o contraseña incorrectos.", message: null };
  if (await userHasPanelMembership(data.user.id)) redirect("/panel");
  await ensureCustomerProfile(data.user); redirect(next);
}
export async function customerSignOutAction() {
  await (await createServerSupabase()).auth.signOut(); redirect("/tienda");
}
