import { randomBytes } from "node:crypto";
import type { createAdminSupabase } from "@/lib/supabase/admin";

export function generateTempPassword(length = 10): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  const bytes = randomBytes(length);
  let out = "";
  for (let i = 0; i < length; i++) out += alphabet[bytes[i]! % alphabet.length];
  return out;
}

export function normalizeInvitePassword(raw: string): string {
  const password = raw.trim();
  if (password.length < 8) throw new Error("La contraseña debe tener al menos 8 caracteres.");
  if (password.length > 72) throw new Error("La contraseña es demasiado larga.");
  return password;
}

export async function setAuthUserPassword(
  admin: ReturnType<typeof createAdminSupabase>,
  userId: string,
  password: string,
) {
  const { error } = await admin.auth.admin.updateUserById(userId, {
    password,
    email_confirm: true,
  });
  if (error) throw new Error(error.message || "No se pudo guardar la contraseña.");
}