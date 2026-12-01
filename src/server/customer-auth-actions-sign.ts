"use server";

import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";
import {
  ensureCustomerProfile,
  userHasPanelMembership,
} from "@/server/customer-auth";
import type { CustomerAuthState } from "@/server/customer-auth-actions-types";
import {
  AUTH_BURST_ERROR,
  authAllowed,
  safeNext,
  siteOrigin,
} from "@/server/customer-auth-actions-shared";

export async function customerSignUpAction(
  _state: CustomerAuthState,
  formData: FormData,
): Promise<CustomerAuthState> {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const next = safeNext(String(formData.get("next") ?? ""));

  if (!email || !password) return { error: "Escribe el correo y la contraseña.", message: null };
  if (password.length < 8) return { error: "La contraseña debe tener al menos 8 caracteres.", message: null };
  if (!(await authAllowed(email))) return { error: AUTH_BURST_ERROR, message: null };

  const supabase = await createServerSupabase();
  const origin = await siteOrigin();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: name || undefined, compruki_role: "customer" },
      emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}`,
    },
  });

  if (error) {
    return { error: "No se pudo crear la cuenta. Revisa el correo o intenta con Google.", message: null };
  }

  if (data.user && data.session) {
    if (await userHasPanelMembership(data.user.id)) {
      redirect("/panel");
    }
    await ensureCustomerProfile(data.user);
    redirect(next);
  }

  return {
    error: null,
    message: "Revisa tu correo para confirmar la cuenta. Luego puedes entrar y continuar el pedido.",
  };
}

export async function customerSignInAction(
  _state: CustomerAuthState,
  formData: FormData,
): Promise<CustomerAuthState> {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");
  const next = safeNext(String(formData.get("next") ?? ""));

  if (!email || !password) return { error: "Escribe el correo y la contraseña.", message: null };
  if (!(await authAllowed(email))) return { error: AUTH_BURST_ERROR, message: null };

  const supabase = await createServerSupabase();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) {
    return { error: "Correo o contraseña incorrectos.", message: null };
  }

  if (await userHasPanelMembership(data.user.id)) {
    redirect("/panel");
  }

  await ensureCustomerProfile(data.user);
  redirect(next);
}

export async function customerSignOutAction() {
  const supabase = await createServerSupabase();
  await supabase.auth.signOut();
  redirect("/tienda");
}

export async function customerGoogleSignInAction(formData: FormData) {
  const next = safeNext(String(formData.get("next") ?? ""));
  if (!(await authAllowed("google-oauth"))) {
    redirect(`/tienda/cuenta?error=limite&next=${encodeURIComponent(next)}`);
  }

  const supabase = await createServerSupabase();
  const origin = await siteOrigin();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}`,
    },
  });

  if (error || !data.url) {
    redirect(`/tienda/cuenta?error=google&next=${encodeURIComponent(next)}`);
  }
  redirect(data.url);
}