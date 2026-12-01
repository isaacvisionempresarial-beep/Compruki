"use server";

import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";
import type { UpdatePasswordState } from "@/server/auth-types";

/**
 * Cambia la contraseña:
 * - Con sesión de recuperación (enlace del correo): solo nueva clave.
 * - Sin esa sesión: correo + contraseña actual + nueva.
 */
export async function updatePassword(_state: UpdatePasswordState, formData: FormData): Promise<UpdatePasswordState> {
  const text = (key: string) => String(formData.get(key) ?? "");
  const [email, currentPassword, password, confirm] = [text("email").trim().toLowerCase(), text("currentPassword"), text("password"), text("confirm")];

  if (password.length < 8) return { error: "La nueva contraseña debe tener al menos 8 caracteres.", ok: false };
  if (password !== confirm) return { error: "La confirmación no coincide con la nueva contraseña.", ok: false };

  const supabase = await createServerSupabase();
  if (!(await supabase.auth.getUser()).data.user) {
    if (!email || !currentPassword) return { error: "Escribe el correo y la contraseña actual, o usa el enlace del correo de recuperación.", ok: false };
    const { error: signError } = await supabase.auth.signInWithPassword({ email, password: currentPassword });
    if (signError) return { error: "Correo o contraseña actual incorrectos.", ok: false };
  }

  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: "No se pudo guardar la nueva contraseña. Intenta de nuevo o pide otro enlace.", ok: false };

  redirect("/panel");
}
