import { createServerSupabase } from "@/lib/supabase/server";

type PasswordUpdateInput = { email: string; currentPassword: string; password: string; confirm: string };

/** Valida y aplica el cambio; devuelve el mensaje de error o null si quedó guardado. */
export async function passwordUpdateError({ email, currentPassword, password, confirm }: PasswordUpdateInput): Promise<string | null> {
  if (password.length < 8) return "La nueva contraseña debe tener al menos 8 caracteres.";
  if (password !== confirm) return "La confirmación no coincide con la nueva contraseña.";
  const supabase = await createServerSupabase();
  if (!(await supabase.auth.getUser()).data.user) {
    if (!email || !currentPassword) return "Escribe el correo y la contraseña actual, o usa el enlace del correo de recuperación.";
    const { error: signError } = await supabase.auth.signInWithPassword({ email, password: currentPassword });
    if (signError) return "Correo o contraseña actual incorrectos.";
  }
  return (await supabase.auth.updateUser({ password })).error ? "No se pudo guardar la nueva contraseña. Intenta de nuevo o pide otro enlace." : null;
}
