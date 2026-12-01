"use server";

import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";
import {
  ensureCustomerProfile,
  getAuthUser,
  userHasPanelMembership,
} from "@/server/customer-auth";
import type { CustomerAuthState } from "@/server/customer-auth-actions-types";
import {
  AUTH_BURST_ERROR,
  authAllowed,
  siteOrigin,
} from "@/server/customer-auth-actions-shared";

export { customerSaveProfileAction } from "@/server/customer-auth-actions-account-profile";

export async function customerRecoverAction(
  _state: CustomerAuthState,
  formData: FormData,
): Promise<CustomerAuthState> {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  if (!email) return { error: "Escribe tu correo.", message: null };
  if (!(await authAllowed(email))) return { error: AUTH_BURST_ERROR, message: null };

  const supabase = await createServerSupabase();
  const origin = await siteOrigin();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/auth/callback?next=${encodeURIComponent("/tienda/cuenta?modo=nueva-clave")}`,
  });
  if (error) {
    return { error: "No se pudo enviar el correo de recuperación.", message: null };
  }
  return { error: null, message: "Si el correo existe, te enviamos el enlace para cambiar la clave." };
}

export async function customerUpdatePasswordAction(
  _state: CustomerAuthState,
  formData: FormData,
): Promise<CustomerAuthState> {
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  if (password.length < 8) return { error: "La nueva contraseña debe tener al menos 8 caracteres.", message: null };
  if (password !== confirm) return { error: "La confirmación no coincide.", message: null };

  const user = await getAuthUser();
  if (!user) return { error: "Abre el enlace del correo otra vez.", message: null };

  const supabase = await createServerSupabase();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: "No se pudo guardar la nueva contraseña.", message: null };

  if (!(await userHasPanelMembership(user.id))) {
    await ensureCustomerProfile(user);
  }
  redirect("/tienda/cuenta");
}
