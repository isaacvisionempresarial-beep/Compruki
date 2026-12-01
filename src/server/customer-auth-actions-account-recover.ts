"use server";

import { createServerSupabase } from "@/lib/supabase/server";
import type { CustomerAuthState } from "@/server/customer-auth-actions-types";
import {
  AUTH_BURST_ERROR,
  authAllowed,
  siteOrigin,
} from "@/server/customer-auth-actions-shared";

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
